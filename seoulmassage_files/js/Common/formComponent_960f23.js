function createForm(target, formData, containerEl="", formSeq="", widgetName="") {
    let wrapEl = $(`
        <form class="${widgetName}"><ul/></form>
    `);
    
    if (containerEl) {
        containerEl.children().html('');
        wrapEl = containerEl;
    }         

    formData.forEach((data, idx) => {
        data.sort_seq = data.sort ? data.sort : idx; 

        const formType = data.form_type            
        if (["date", "submit"].includes(formType) && widgetName) 
            data.form_type = widgetName + formType.charAt(0).toUpperCase() + formType.slice(1);
        
        const el = this.formEl(data, wrapEl, formSeq, target);
        wrapEl.children().append(el);
    });

    if (!containerEl) return wrapEl;
}

function formEl(data, formEl=null, formSeq=null, target=null,) {
    const formName = data.form_name;
    const formDesc = data.form_memo ?? data.form_desc;
    const formType = data.form_type;
    const formPilsu = (data.form_required == 1) ? ' pilsu' : '';

    let itemEl = '';

    const el = $(`
        <li class="form_type_${formType}${formPilsu}">
            <dl class="form_section">        
                <dd class="form_items"/>
            </dl>
        </li>
    `)
    
    if (formType != 'text' && formType != 'submit' && formType != 'reservationSubmit') {
        const titleEl = $(`
            <dt class="form_texts">
                <div class="form_title"><h4>${formName}<span class="icon_pilsu"></span></h4></div>
                <div class="form_desc"><p>${formDesc}</p></div>
            </dt>
        `)

        if(!formDesc) titleEl.find(".form_desc").remove()

        el.find('dl').prepend(titleEl);
    } 

    switch(data.form_type) {
        case 'attach':
            itemEl = this[`${data.form_type}El`](data, formSeq);
        break

        case 'submit':
            itemEl = this[`${data.form_type}El`](formEl, data, formSeq);
        break

        case "reservationSubmit":
            itemEl = this[`${data.form_type}El`](target, formEl, data);
        break
            
        default :      
            itemEl = this[`${data.form_type}El`](data);            
    }
    
    el.find('dd').append(itemEl);

    return el;
}

//input
function inputEl(data) {
    const el = $(`
        <input type="text" name="form_${data.sort_seq}" placeholder="${data.form_placeholder}" />      
    `)

    return el
}

//약관동의
function termEl(data) {
    const el = $(`
        <div>
            <div class="term_contents">
                <pre>${data.form_options.form_term_contents}</pre>
            </div>
            <div class="mt10 radio_checkbox_type2">
                <label>
                    <input type="checkbox" class="checkbox form_term_agree" name="form_${data.sort_seq}">
                    <em>${data.form_options.form_agree_comment}</em>
                </label>
            </div>
        </div>
    `)

    return el
}    

//단문형
function textEl(data) {            
    return data.form_name
}

//전화번호
function phoneEl(data) {
    const el = $(`
        <ul class="item_article">             
            <li class="phone_number">
                <input type="tel" name="form_${data.sort_seq}" placeholder="${data.form_placeholder}" />
            </li>
        </ul>
    `)

    if (data.form_options.form_country_code_type == '1') {
       const nationEl = $(`
            <li class="nation_select_area">
                <select name="form_${data.sort_seq}_code"></select>
            </li>
        `)
        el.prepend(nationEl);


        //국가 코드 추가
        nationList('phone', nationEl.find("select")).then((output) => {
            nationEl.append(output);
        })
    }
    
    // #CLICKN-1596 컨택폼 인증 추가
    if (data.dynamicCertified) {
        if (data.isRequiredCertified) {
            const $input = el.find('input').first();
            setCertifiedInput($input, data.dynamicCertified, data.form_options?.certified_key);
        }
    }

    return el
}

// 인증 폼으로 만들기
function setCertifiedInput($input, dynamicCertified, certifiedKey) {
    dynamicCertified.render($input, {
        parameters: {
            certified_form_type: 'once',
            certified_type: 'none',
            certified_use: 'reservation',
            certified_key: certifiedKey, // 세션에 저장될 인증키
            certified_title:'휴대폰 인증',
        },
        events: {
            onSuccess: (response) => {
                // 인증성공시 성공처리
                //console.log('컨택폼 인증 성공', $input, response);
                $input.val(response.certified_target)
            },
            onFailure: (response) => {
                console.log(response);
            },
        }
    });
}

//라디오 버튼
function radioEl(data) {
    const el = $(`<div class="radio_check_group radio_checkbox_type2 resp_radio" />`);
    
    $.each(data.form_options.option_items,function(idx){        
        const radioItemEl = $(`
            <label>
                <input type="radio" name="form_${data.sort_seq}" value="${this}" />
                <em>${this}</em>
            </label>
        `)
        el.append(radioItemEl);
    });

    //첫번째 아이템 선택 체크
    el.children().eq(0).find('input').attr('checked', true);
    
    return el
}

//체크박스
function checkboxEl(data) {
    const el = $(`<div class="radio_check_group radio_checkbox_type2 resp_checkbox" data-select-count='${data.form_options.multi_select_count}'/>`)     
    
    $.each(data.form_options.option_items, function(){
        const checkboxItemEl = $(`
            <label>
                <input type="checkbox" name="form_${data.sort_seq}[]" value="${this}" />
                <em>${this}</em>
            </label>
        `)
        el.append(checkboxItemEl);
    });
    
    //복수 선택
    const multiCheckLimit = data.form_options.multi_select_count;    
    if (multiCheckLimit > 0) {           
        el.find('input[type="checkbox"]').on('change', function () {
            const len = $(this).closest('[data-select-count]').find('input[type="checkbox"]:checked').length;
            if (len > multiCheckLimit) {
                alert('선택할 수 있는 최대 개수를 초과하였습니다.');
                $(this).prop('checked', false);
            }
        });
    }   

    return el
}

//셀렉트 박스
function selectboxEl(data) {
    const el = $(`<select name="form_${data.sort_seq}" data-lang-group="G00087" />`)

    el.append(`<option value="" data-key-code="CF0006">&nbsp;${getLang('CF0006')}&nbsp;</option>`); 

    $.each(data.form_options.option_items, function(){        
        el.append(`<option value="${this}">&nbsp;${this}&nbsp;</option>`);
    });

    return el
}

//장문형
function textareaEl(data) {
    const el = `<textarea name="form_${data.sort_seq}" placeholder="${data.form_placeholder}"></textarea>`;
    return el
}

//이메일
function emailEl(data) {
    const el = `<input type="email" name="form_${data.sort_seq}" placeholder="${data.form_placeholder}" />`
    return el
}

//주소
function addressEl(data) {
    const el = $(`
        <ul class="item_article2" data-lang-group="G00086">
            <li>    
                <span class="addressKor">
                    <input type="text" name="form_${data.sort_seq}_zipcode" class="zipCodeKor" style="width:80px;" data-key-code="CF0009" placeholder="${getLang('CF0009')}" readonly />&nbsp;
                    <button type="button" name="btn_zip_search" class="btn_resp color4" data-key-code="CF0010">${getLang('CF0010')}</button>
                </span>
                <span class="addressOverseas">
                    <input type="text" name="form_${data.sort_seq}_zipcode" style="width:200px;" placeholder="Zip / Postal Code" disabled="disabled" />
                </span>
            </li>
            <li class="addressKor"><input type="text" name="form_${data.sort_seq}_address" class="addressKor" readonly /></li>
            <li class="addressKor"><input type="text" name="form_${data.sort_seq}_address_detail" class="addressKorDetail" /></li>
            <li class="addressOverseas"><input type="text" name="form_${data.sort_seq}_address" placeholder="State / Region" disabled="disabled" /></li>
            <li class="addressOverseas"><input type="text" name="form_${data.sort_seq}_address_detail" placeholder="City" disabled="disabled" /></li>
            <li class="addressOverseas"><input type="text" name="form_${data.sort_seq}_address_detail2" placeholder="Detail Address" disabled="disabled" /></li>
        </ul>  
    `)

    //국가 코드 추가
    if (data.form_options.form_country_code_type == '1') { 
        const nationEl = $(`<select name="form_${data.sort_seq}_code"></select>`); 
        el.children().eq(0).prepend(nationEl);
          
        nationList('address', nationEl).then((output) => {     
            output.on('change', function () {
                const addressEl = $(this).closest('.form_type_address');
                addressEl.find('.addressKor').hide();
                addressEl.find('.addressKor input').attr('disabled', true);
                addressEl.find('.addressOverseas').show();
                addressEl.find('.addressOverseas input').attr('disabled', false);
                
                if ($(this).val() == 'KOR') {
                    addressEl.find('.addressKor').show();
                    addressEl.find('.addressKor input').attr('disabled', false)
                    addressEl.find('.addressOverseas').hide();
                    addressEl.find('.addressOverseas input').attr('disabled', true);
                } 
            })
        })
    }

    //우편번호 검색
    el.find('button[name="btn_zip_search"]').on('click', function() {                       
        const daumPostElement = $('#daum_post_element').get(0);
        const addressEl = $(this).closest('.form_type_address');
        
        new daum.Postcode({
            width: '100%',
            oncomplete: function(data) {
                const address = getAddress(data);
                addressEl.find('input.zipCodeKor').addClass('on').val(address.zipcode); // 우편번호
                addressEl.find('input.addressKor').addClass('on').val(address.streetFull); // 주소 1단계
                addressEl.find('input.addressKorDetail').focus();
                if (typeof hideCenterLayer === 'function') hideCenterLayer();
                if ($("#daumPostModal").length > 0) $('#daumPostModal').modal('hide');
            }
        }).embed(daumPostElement, {
            q: "",
            autoClose: false,
        });
        // embed를 통해 먼저 레이어 팝업에 그린 뒤, show 하도록 함
        if (typeof showCenterLayer === 'function') showCenterLayer("#daumPostWrapElement[data-key='daum_post']");          
        if ($("#daumPostModal").length > 0) $('#daumPostModal').modal('show');
    });

    return el
}


//날짜
function dateEl(data) {
    const el = $(`<div/>`);
    const timeSelect = data.form_options.time_select
    
    //날짜 선택    
    const startDateEl = this.calendarEl(`form_${data.sort_seq}_sdate`, 'startDate');  
    el.append(startDateEl);

    //시간 선택            
    if (timeSelect) {
        const startTimeEl = this.timeEl(`form_${data.sort_seq}_stime`, timeSelect)
        el.append(startTimeEl);
    }
    
    //기간 설정 
    let endDateEl = '';    
    if (data.form_options.form_range_select_type == '1') {
        el.append('<br class="mo_420_show" />&nbsp;~&nbsp;<br class="mo_420_show" /><label class="calendar_select">')

        //날짜 선택
        endDateEl = this.calendarEl(`form_${data.sort_seq}_edate`, 'endDate');        
        el.append(endDateEl)      

        endDateEl.find('input').datepicker({
            language: 'ko',
            showOtherMonths: false,
            selectOtherMonths: false,
            onSelect: function(resDate) {                
                startDateEl.find('.startDate').datepicker({
                    maxDate: new Date(resDate),
                });                         
            }
        });

        //시간 선택
        if (timeSelect) {
            const endTimeEl = this.timeEl(`form_${data.sort_seq}_etime`, timeSelect)
            el.append(endTimeEl);
        }
    }

    startDateEl.find('input').datepicker({
        language: 'ko',
        showOtherMonths: false,
        selectOtherMonths: false,
        onSelect: function(resDate) {
            if (endDateEl) {
                endDateEl.find('.endDate').datepicker({
                    minDate: new Date(resDate),
                });
            }         
        }
    });

    return el
}

//일 선택
function calendarEl(name, className) {
    const el = $(`
        <label class="calendar_select">
            <input type="text" name="${name}" style="width:124px;" class="${className}" autocomplete="off" />
            <i class="fa fa-calendar"></i>
        </label>      
    `)

    return el
}

//시간 선택
function timeEl(name, timeSelect) {
    const el = $(`<select name="${name}" data-time-type="${timeSelect}" class="ml5">`)

    $.ajax({
        type: 'get',
        async: true,
        url: '/modules/json_configs/contactform_times',
        success: function (res) {            
            $.each(res[timeSelect], function (key) {
                const value = res[timeSelect][key]["val"];
                const name = res[timeSelect][key]["name"];
                el.append(`<option value="${value}">&nbsp;${name}&nbsp;</option>`)
            });           
        },        
    });

    return el
}

//캡차
function captchaEl() {
    const el = $(`
        <table class="captcha_table" data-lang-group="G00085">
            <tr>
                <td rowspan="2" class="img_area"><div class="captchaDetail" title="Refresh"></div></td>
                <td class="btn_area"><button class="btn_resp captcha_refresh"><i class="fa fa-refresh"></i></button></td>
            </tr>
            <tr>
                <td class="input_area"><input type="text" id="captcha" name="captcha" class="captcha_input" data-key-code="CF0014" placeholder="${getLang('CF0014')}" autocomplete="off"></td>
            </tr>
        </table>
    `)

    el.find('.captchaDetail').load('/captcha/image_tag?captcha_keyed=1'); // 발급 ID 방식(CaptchaStorage) — 신청 시 captcha_id 전송
    
    el.find('.captchaDetail').on('click', function () { 
        $(this).closest('.form_contents').find('.captcha_input').focus();
        return false;
    });

    el.find('.captcha_refresh').on('click', function () {           
        $(this).closest('.form_contents').find('.captchaDetail > img').trigger('click');
        $(this).closest('.form_contents').find('.captcha_input').focus();
        return false;
    });

    return el;
}

//파일 첨부
function attachEl(data, formSeq) {
    const el = $(`
        <div data-lang-group="G00082">
            <div class="form_attach_area">
                <input type="hidden" name="form_${data.sort_seq}_org_filename" class="fileName" />
                <input type="hidden" name="form_${data.sort_seq}_file_seq" class="fileSeq" />
                <button type="button" name="form_${data.sort_seq}_button" class="form_attach_btn btn_resp color4" data-idx="${data.sort_seq}" data-key-code="CF0016">${getLang('CF0016')}</button>
                <span class="form_attach_filename"></span>
            </div>
        </div>
    `)

    let seq = ''        
    if (formSeq) seq = "/" + formSeq;

    el.find('.form_attach_btn').one('mouseenter', function () {       
        $(this).dropzone({
            url: '/contactform/upload' + seq,
            method: 'post',
            headers: {
                'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
            },
            parallelUploads: 1,
            // 파일을 올리는 파일첨부 항목 번호 — 서버가 이 항목의 허용 확장자로 검사한다
            params: { form_idx: data.sort_seq },
            success: function(file, serverRes) {
                const filename = serverRes.orgname;
                const fileSeq = serverRes.file_seq;

                el.find('.form_attach_filename').text(filename);
                el.find('.fileName').val(filename);
                el.find('.fileSeq').val(fileSeq);

                this.removeFile(file); // 메세지창 제거
            },
            error: function (jqXHR, textStatus, errorThrown) {
                alert(textStatus.error);
            }
        });
    });

    return el
}

/** 국가 목록 표시 이벤트 핸들러 */
async function nationList(formType, el) {   
    $.ajax({
        type: 'get',
        async: true,
        url: '/contactform/nationals',
        success: (res) => {          
            const data = res.nationals;
            Object.keys(data).forEach(key => {
                const code = data[key].code;
                const name = data[key].name;
                let optionEl = $(`<option value="${code}">&nbsp;${name}(${code})&nbsp;</option>`);
                if (formType == 'address') {
                    optionEl = $(`<option value="${key}">&nbsp;${name}&nbsp;</option>`);
                }                
                el.append(optionEl)
            })           
        },        
    });

    return el;
}

//데이터 전송
function submitEl(formEl, data, formSeq) {
    const el = $(`<button type="button" class="btn_resp form_send formBtnBorder formBtnBg formBtnText">${data.form_name}</button>`)
    const captchaEl = formEl.find('.form_type_captcha');
    
    el.on('click', () => {
        let formData = formEl.find(':not([disabled])').serialize();
        // 보안문자 발급 ID — 서버가 이 ID 의 정답으로 검증한다(한 페이지에 보안문자가 여럿이어도 각자 유효). 없으면 서버가 기존 방식(마지막 발급분)으로 검증
        const captchaId = formEl.find('.form_type_captcha .captchaDetail > img').attr('data-captcha-id');
        if (captchaId) formData += '&captcha_id=' + encodeURIComponent(captchaId);

        let seq = ''        
        if (formSeq) seq = "/" + formSeq;

        $.ajax({
            type: 'post',
            url: '/contactform' + seq,
            data: formData,
            success: function (res) {
                if (res.result == false) {
                    alert(res.error);
                    // 보안 문자 새로고침 처리                   
                    if (captchaEl.length) {
                        captchaEl.find('.captcha_refresh').click();
                        captchaEl.find('input[name="captcha"]').blur();
                    }
                } else {
                    alert(getLang('CF0021'));
                    googleAdsAutoTrackingEvent("contactform_completed");
                    location.reload();
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                // 오류&유효성 문구 안내
                alert(jqXHR.responseJSON.error);

                // 포커스 이벤트
                const target = Object.keys(jqXHR.responseJSON.datas)[0];
                formEl.find('[name="' + target + '"').focus();

                // 자동입력방지 문구 새로고침
                if (target === 'captcha') {
                    captchaEl.find('.captcha_refresh').click()                   
                }
            }
        });  
    })

    return el
}

//예약일정
function reservationDateEl(data) {
    const el = $(`
        <div> 
            <div id="dateSelectCalendar"/>
            <div class="time_set" />
        </div>
    `)        
    
    return el
}

function createCalendar(target) {
    const el = target.itemEl.find("#dateSelectCalendar"); 

    const option = {
        initialView: 'dayGridMonth',
        locale: window.locale,
        headerToolbar: {
            left: '',
            center: 'prev,title,next',
            right: ''
        },            
        dayCellContent: function (info) {
            if (info.view.type === "dayGridMonth") {
                // 월로 볼 때 날짜 옆 "일" 글자 제거   
                const dayCell = $(`
                    <div>
                        <a class="fc-daygrid-day-number">${info.dayNumberText.replace("일", '')}</a>
                    </div>
                `);
                
                //오늘 텍스트 출력
                if (info.isToday) {
                    dayCell.find("a").append(`<p>오늘</p>`);
                }
                
                //예약가능 여부 표시
                const date = moment(info.date).format('Y-MM-DD')
                const isAvailable = target.slotData.datas[date]?.available ?? false;                
                if (!isAvailable) {
                    dayCell.find("a").addClass("disabled");
                }
                
                return { html: dayCell.html() };
            }

            return { domNodes: [] };
        },              
        dateClick: (info) => {
            el.next().html('');
            
            //예약가능 날짜 여부 확인
            const date = moment(info.date).format('Y-MM-DD');
            const isAvailable = target.slotData.datas[date]?.available;
            if (!isAvailable) return

            target.slotData.startDate =  moment(info.date).format('Y-MM');
            target.slotData.endDate = moment(info.date).format('Y-MM');

            //선택 날짜 표시
            /*
            const color = target?.optionData?.options.tertiary_color ?? "#E3F0FD";
            $(".fc-theme-standard td").css("background", "");
            $(info.dayEl).css("background", color);
            */
            el.find(".selected").removeClass("selected");
            $(info.dayEl).addClass("selected");
            
            //예약시간 리스트 생성          
            createSlotList(target, info.dateStr);

            const obj = {
                slot_date: date,
                slot_time: $(this).data("time")
            }

            target.selectSlot[0] = obj; 
        },    
        events: (info) => {
            const startDate = moment(info.start).format('Y-MM');
            const endDate = moment(info.end).format('Y-MM');
            
            //슬롯 데이터 가져오기
            $.ajax({
                type: 'get',
                async: false,
                url: '/reservations/slots',
                data: {
                    start_date: startDate,
                    end_date: endDate
                },
                success: function(res){
                    target.slotData = {};
                    target.slotData.datas = res.datas;
                    target.slotData.startDate = startDate;
                    target.slotData.endDate = endDate;
                },
                complete: () => {                    
                }
            })     
        }                
    }
    
    //캘리더 생성
    const fullcalendar = new FullCalendar.Calendar(el.get(0), option);
    fullcalendar.render()   
}

function createSlotList(target, date) {   
    const html = $(`
        <div class="mt20">
            <dl>
                <dt>오전</dt>
                <dd class="am"></dd>
            </dl>
            <dl class="mt15">
                <dt>오후</dt>
                <dd class="pm"></dd>
            </dl>
        </div>
    `);        
    
    const el = target.itemEl.find("#dateSelectCalendar");
    const slotTimeData = target.slotData.datas[date]?.slotTime;

    if (slotTimeData) {
        $.each(slotTimeData, (attr, val)=> { 
            const time = moment(attr, 'HH:mm');
            const el = $(`<p data-time="${attr}" >${attr}</p>`);

            if (!val.available) el.addClass("disabled");

            if (time.isSameOrBefore(moment('12:00', 'HH:mm'))) {
                html.find(".am").append(el);
            } else {
                html.find(".pm").append(el);
            }

            el.on("click", function() {
                html.find(".on").removeClass("on");
                $(this).addClass("on");
                
                const obj = {
                    slot_date: date,
                    slot_time: $(this).data("time")
                }

                target.selectSlot[0] = obj; 
            })
        })

        el.next().append(html);    

    } else {
        const obj = {
            slot_date: date             
        }

        target.selectSlot[0] = obj; 
    };
}

//예약일정
function reservationSubmitEl(target, formEl, data) {
    const el = $(`
        <div>
            <button class="reservation_btn" type="button">${data.form_name}</button>
        </div>
    `);

    el.find("button").on('click', () => {
        const formTermAagreeEl = formEl.find(".form_term_agree");
        if (formTermAagreeEl.val() === "on") formTermAagreeEl.val("Y");
    
        const formData = formEl.find(':not([disabled])').serializeArray(); 
        formData.filter(val => {
            val.name = val.name.replace("zipcode", "zip_code");
            val.name = val.name.replace("address_detail", "detail_addr");
            val.name = val.name.replace("address", "base_addr");            
        })        
        
        const param = {
            reservable_item_seq: data.reservable_item_seq,
            start_date: target.slotData.startDate,
            end_date: target.slotData.endDate,
            reservation_forms: this.objToJson(formData),
            select_slots: target.selectSlot
        }

        $.ajax({
            type: 'post',
            url: target.submitUrl,
            data: param,
            success: function (res) {
                alert(res.result_msg);
                if (res.result == true) {               
                    location.reload();
                } else {                  
                    // 포커스 이벤트                    
                    const target = Object.keys(res.datas)[0];
                    let formName = target.replace('reservation_forms.','');
                    formEl.find('[name="' + formName + '"').focus();
                    $.each(res.datas, (attr, val) =>{
                        //console.log(attr, val)
                    })      
                }                               
            },
            error: function (jqXHR, textStatus, errorThrown) {
                // 오류&유효성 문구 안내
                alert(jqXHR.responseJSON.error);

                // 포커스 이벤트
                const target = Object.keys(jqXHR.responseJSON.datas)[0];
                formEl.find('[name="' + target + '"').focus();               
            }
        });  
    })    

    return el
}

function objToJson(formData){
    const data = formData;
    const obj = {};
    let saveName = "";

    $.each(data, function(idx, ele) {    
        if (ele.name.indexOf("[]") >= 0) { 
            ele.name = ele.name.replace("[]", "");
            if (saveName !== ele.name) obj[ele.name] = [];            
            obj[ele.name].push(ele.value)
            saveName = ele.name;
        } else {
            obj[ele.name] = ele.value;
        }        
    });

    console.log(obj)

    return obj;
}


