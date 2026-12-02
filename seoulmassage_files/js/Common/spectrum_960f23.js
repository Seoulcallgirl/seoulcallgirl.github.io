/**
 * spectrum options
 * - flat : 항상 떠있게 할지(type: flat과 동일)
 * - showInput : input 노출 여부
 * - allowEmpty : 공백 가능 여부
 * - showAlpha : 투명도 노출 여부
 * - disabled : 비활성화 여부
 * - showPalette : 팔레트 노출 여부
 * - palette : 기본 팔레트 설정
 * - showPaletteOnly : 클릭 시 처음에 팔레트만 보이게 할지 여부
 * - togglePaletteOnly : 팔레트 내 토글버튼 여부
 * - togglePaletteLessText : 팔레트 Less 텍스트
 * - togglePaletteMoreText : 팔레트 More 텍스트
 * - showSelectionPalette : 팔레트 적용기록 사용 여부
 * - localStorageKey : 팔레트 적용기록 localStorage의 Key 값
 * - selectionPalette : 팔레트 적용기록 수동 생성
 * - maxSelectionSize : 팔레트 최대 적용기록 (default: 8)
 * - hideAfterPaletteSelect : 색상 선택 후 colorPicker 숨길 지 여부
 * - clickoutFiresChange : 색상 변경 후 바깥영역 클릭 시 선택한 값 반영할지 여부
 * - showInitial : 색상 변경 전 값을 보여줄 지 여부
 * - chooseText : "적용" 버튼 텍스트
 * - cancelText : "취소" 버튼 텍스트5
 * - showButtons : 취소/적용 버튼 노출 여부
 * - containerClassName : colorPickerSelector 클래스 이름
 * - replacerClassName : colorPicker 클래스 이름
 * - preferredFormat : colorPickerSelector 노출 방식(color, text, component, flat)
 * - type : 색 적용시 실행할 함수(적용 버튼을 눌러야 함)
 * - change : 색 적용시 실행할 함수(적용 버튼을 눌러야 함)
 * - move : 색 적용시 실행할 함수(실시간 반영)
 * - hide : colorPicker 창 닫을 때 실행할 함수
 * - show : colorPicker 창 열릴 때 실행할 함수
 * - beforeshow : colorPicker 창 열기 전 실행할 함수
 * - dragstart : 색 드래그 시작 시 실행할 함수
 * - dragstop : 색 드래그 종료 시 실행할 함수
 */
const spectrumOption = {
    showInput: true,
    allowEmpty: true,
    showAlpha: false,
    disabled: false,
    showPalette: true,
    showPaletteOnly: false,
    togglePaletteOnly: false,
    togglePaletteLessText: '숨기기',
    togglePaletteMoreText: '더보기',
    showSelectionPalette: true,
    localStorageKey: "clickn.spectrum",
    hideAfterPaletteSelect: false,
    clickoutFiresChange: true,
    showInitial: true,
    chooseText: "적용",
    cancelText: "취소",
    showButtons: false,
    preferredFormat: "hex",
    type: "text",
    useDrag: false,
};

/**
 * element에 spectrum 실행을 위한 클릭 이벤트를 생성한다.
 * @param {HTMLElement} el input 태그로 되어있는 element
 * @param {function} callback 변경된 color 값을 callback 해주는 함수
 * @param {object} option spectrum을 초기화할 때 사용할 option
 * @returns {HTMLElement}
 */
function createSpectrum(el, callback = () => { }, option = {}) {
    /*
    el.hover(function(){
        $(this).attr('style', `background-color: ${color}; border: 2px solid #5a626e !important; border-radius: 3px;`);
    }, function () {
        $(this).attr('style', `background-color: ${color}; border: 2px solid white !important; border-radius: 3px;`);
    });*/

    if ($('.sp-container').length === 0) {
        const _this = this;

        el.on('click', () => {
            //스펙트럼 생성
            el.spectrum({ ...spectrumOption, ...option });  
            
            el.on("show.spectrum", (_, color) => {
                redesignSpectrum(el);
                const fontColor = el.css("color");
                const alpha = color ? color._a : 0;
                if (alpha !== 1) {
                    updateSpectrum(el, null, fontColor);
                    el.spectrum('set', null);
                } else {
                    updateSpectrum(el, color, fontColor);
                }
                customInputValue();

                el.attr('style', this.borderCss(color, "#000"));
                el.off('mouseenter mouseleave');
            });

            el.spectrum('show');

            // 만약 spectrum의 출력 영역 높이가 viewport를 넘어갈 때 조정
            const spHeight = $('.sp-container').height();
            const spOffset = $('.sp-container').offset();
            const viewportHeight = $(window).height();
            if (spHeight + spOffset.top > viewportHeight) {
                $('.sp-container').css('top', `${spOffset.top - (spHeight + spOffset.top - viewportHeight)}px`);
            }            
           
            //스펙트럼 색상 선택 시 이벤트           
            el.on("move.spectrum", (_, color) => {
                redesignSpectrum(el);
                const fontColor = el.css("color");
                updateSpectrum(el, color, fontColor);
                customInputValue();

                //색상 적용 시 발생 함수
                if (callback) {
                    const hexCode = color ? color.toHexString() : 'transparent';
                    callback(hexCode, "move");
                }
            });  
            
            el.on("dragstop.spectrum", (_, color) => {     
                //색상 적용 시 발생 함수
                if (callback) {
                    const hexCode = color ? color.toHexString() : 'transparent';
                    callback(hexCode, "dragstop");
                }
            });

            el.on("dragstart.spectrum", (_, color) => {     
                //색상 적용 시 발생 함수
                if (callback) {
                    const hexCode = color ? color.toHexString() : 'transparent';
                    callback(hexCode, "dragstart");
                }
            });

            //스펙트럼 닫힐 때 이벤트
            el.on("hide.spectrum", (_, color) => {
                el.off("show.spectrum move.spectrum hide.spectrum");
                el.spectrum("destroy");
                const fontColor = el.css("color");
                updateSpectrum(el, color, fontColor); 
                el.attr('style', this.borderCss(color, "#FFF"));

                const _this = this;
                el.hover(function(){
                    $(this).attr('style', _this.borderCss(color, "#5a626e"));
                }, function () {
                    $(this).attr('style', _this.borderCss(color, "#FFF"));
                });
            });

            //디자인 적용
            redesignSpectrum(el);

             // 스포이드 생성
            spoidSpectrum(el, callback);              
           
            return false;
        });
    }
}

function borderCss(color, borderColor) {
    let style = `border: 2px solid ${borderColor} !important; border-radius: 3px;`;

    if (!color || color == 'transparent') { 
        style += ` background-repeat:no-repeat;background-size:contain;background-image:url('/images/spectrum/no_color.png');`       
    } else {
        style += ` background-color: ${color};`
    }

    return style
}

/**
 * spectrum 내의 input 값을 커스텀으로 변경
 */
function customInputValue() {
    // selector - input 내에 #을 before로 줬기 때문에 # 삭제
    const input = $('div.sp-picker-container > div.sp-flex > div.sp-input-container.sp-cf > input');
    const inputValue = input.val();
    if (inputValue && inputValue.includes('rgba')) {
        try {
            const tmp = inputValue.replace('rgba', '').replaceAll(/[() ;]/g, '').split(',');
            input.val(tmp.slice(0, 3).map((i) => Number(i).toString(16)).join(''));
        } catch(e) {
            input.val('');
        }
    } else {
        input.val(inputValue ? inputValue.replace('#', '') : inputValue);
    }
}

/**
 * spectrum의 이벤트 핸들러를 통해 받은 color object를 사용하기 쉬운 데이터로 변환한다.
 * @param {object} color spectrum 이벤트 핸들러를 통해 받은 color object
 * @returns {object}
 * - hex : "ff0000"
 * - hexString : "#ff0000"
 * - rgb : {"r":255,"g":0,"b":0}
 * - rgbString : "rgb(255, 0, 0)"
 * - hsv : {"h":0,"s":1,"v":1}
 * - hsvString : "hsv(0, 100%, 100%)"
 * - hsl : {"h":0,"s":1,"l":0.5}
 * - hslString : "hsl(0, 100%, 50%)"
 * - name : "red"
 */
function convertColor(color) {
    if (color) {
        return {
            hex: color.toHex(),
            hexString: color.toHexString(),
            rgb: color.toRgb(),
            rgbString: color.toRgbString(),
            hsv: color.toHsv(),
            hsvString: color.toHsvString(),
            hsl: color.toHsl(),
            hslString: color.toHslString(),
            name: color.toName(),
        }
    } else {
        return null;
    }
}


/**
 * spectrum 내 디자인을 재구성한다.
 * - spectrum 헤더 생성
 * - spectrum palette 내 "최근 사용 컬러" UI 생성
 * - spectrum selector 내 initial, inputBox, spoid UI 재조합 및 수정
 * @param {HTMLElement} el spectrum이 적용되어있는 element
 */
function redesignSpectrum(el) { 
    /**
     * color-picker-header
     */
    if ($('.sp-header').length === 0) {
        $('.sp-palette-container').before($(`
            <div id="color_picker_selector_header" class="sp-header">
                <h2 style="font-size: 16px; color: #333333; font-weight: 700;">색상 선택</h2>
                <button class="closeBtn" style="background: url('/images/spectrum/close.png') no-repeat center;"></button>
            </div>
        `));
    }

    $(".sp-header .closeBtn").on("click", () => {
        el.spectrum("destroy");
    })

    /**
     * color-picker-palette
     */
    if ($('.sp-palette.sp-thumb').find($('hr')).length === 0) {
        const selection = $('.sp-palette-row-selection');
        // 최근 사용한 컬러가 존재할 경우 그 중에 rgba로 입력된 버튼만 수정
        if (selection.children().length !== 0) {
            selection.children().map((_, el) => {
                if ($(el).attr('data-color').includes('rgba')) {
                    $(el).attr({
                        'title': 'tranparent',
                        'data-color': ''
                    });
                    $(el).addClass('sp-clear-display');
                    $($(el).children()[0]).css('background-color', 'transparent');
                }
            });
        }
        // 만약 최근 사용한 컬러가 8개 미만일 경우 빈 컬러 생성
        const selectionLength = selection.children().length;
        for (let i = 0; i < 8 - selectionLength; i += 1) {
            selection.append($(`
                <span class="sp-palette-disable"></span>
            `));
        }
        $('.sp-palette-row-0').before($('<p style="font-size: 14px; color: #999999; margin: 0 0 3px 3px;">최근 사용 컬러</p>'));
        $('.sp-palette-row-0').before(selection);
        $('.sp-palette-row-0').before($('<hr style="display: block !important; background: #e4e4e4; height: 1px; border: 0; margin: 6px 0;" />'));
    }

    /**
     * color-picker-selector
     */
    // 관리자 모드일 때 투명 버튼 제거
    if ($('.auto_keyword').length)  {
        $('.sp-clear.sp-clear-display').remove();
        $('.sp-hue').css({
            'top': '0',
            'height': '100%'
        });

        // color-picker-selector 내의 input 값에 들어가는 공백을 방지하기 위한 부분 (공백 시 투명)
        $('.sp-input').on('focus', (e) => {
            $('.sp-input').attr('data-before-value', e.target.value);
        });
        $('.sp-input').on('change', (e) => {
            if (e.target.value === '') {
                const color = $('.sp-input').attr('data-before-value');
                $('.sp-input').val(color);
                updateSpectrum(el, color);
                el.spectrum('set', color);
                redesignSpectrum();
            } else {
                $('.sp-input').attr('data-before-value', e.target.value);
            }
        });
    }
    // initial, input, spoid 재조합
    if ($('.sp-flex').length === 0) {
        $('.sp-top').after($('<div class="sp-flex"></div>'));
        $('.sp-flex').append($('.sp-initial'));
        $('.sp-flex').append($('.sp-input-container'));
    }
    // initial 수정
    const arrow = $('<p class="sp-arrow" style="background: url(\'/images/spectrum/arrow.png\') no-repeat center; width: 10px; height: 10px; margin: 0 3px;"></p>');
    const init = $('.sp-initial').find($('.sp-thumb-el.sp-thumb-active'));
    const clear = $('.sp-initial').find($('.sp-thumb-el.sp-clear-display'));
    const target = init.length ? init : clear;
    if ($('.sp-palette-row-initial').find($('.sp-arrow')).length === 0 && target.length !== 0) {
        target[target.length > 1 ? 1 : 0].before(arrow[0]);
    }
    const before = $('.sp-palette-row-initial').children().first();
    if (before.attr('data-color') && before.attr('data-color').includes('rgba')) {
        $(before).attr({
            'title': 'tranparent',
            'data-color': ''
        });
        $(before).addClass('sp-clear-display');
        $($(before).children()[0]).css('background-color', 'transparent');
    }
    
    // input 박스의 height 강제(admin 모드에서는 이미 height가 important로 선언되어있기 때문)
    $('.sp-input').attr('style', 'height: 32px !important; padding: 0 5px 0 18px !important; text-align: start;');    

    $('.sp-container').css('transform', 'translate(-40px, 8px)');
    $('.sp-dragger').css({
        'border': '2px solid white',
        'border-radius': '50%'
    });
    $('.sp-slider').css({
        'border': '2px solid white',
        'background': 'transparent',
        'height': '10px',
        'width': '10px',
        'left': '-1px',
        'margin-top': '10px'
    });
}

/**
 * spectrum color 변경에 따라 특정 element의 배경색 등을 변경한다. (label 배경 변경 등)
 * @param {HTMLElement} el 변경된 색상을 적용할 element
 * @param {string | object | null | undefined} color 변경된 background 색상
 * @param {string} fontColor 변경된 font 색상
 */
function updateSpectrum(el, color, fontColor) {
    if (color && color!='transparent') { 
        el.css({
            "background-color": typeof color === 'string' ? color : color.toHexString(),
            "background-repeat": "",
            "background-size": "",
            "background-image": "",
            "color": fontColor,
        });
        el.val(color);
    } else {
        el.attr('style', `background-repeat:no-repeat;background-size:contain;background-image:url('/images/spectrum/no_color.png');border:2px solid white !important;`);
        el.val('');
    }
}

/**
 * spectrum 내 스포이드 element 생성 후 색상 선택 시 실행할 함수도 실행한다.
 * @param {HTMLElement} el spectrum이 적용되어있는 element
 * @param {function} callback 적용 후 변경된 색상을 callback 해주는 함수
 */
function spoidSpectrum(el, callback = () => {}) {
    if ($('.spoid').length === 0) {
        if (window.EyeDropper) {
            const eyeDropper = new EyeDropper(); // 브라우저에서 기본 제공하는 색깔 스포이드 객체
            // 스포이드 버튼 생성
            const spoid = $(`<button class="spoid" style="background: url('/images/spectrum/spoid.png') no-repeat; "></button>`);
            spoid.on('click', () => eyeDropper.open().then((result) => {
                el.spectrum('set', result.sRGBHex);
                redesignSpectrum(el);

                updateSpectrum(el, result.sRGBHex);
                
                if (callback) { 
                    callback(result.sRGBHex, "click");
                }

            }));
            $('.sp-flex').append(spoid);
        } else {
            // 브라우저에서 EyeDropper()를 지원해주지 않을 경우
            $('.sp-input-container').css('width', '110px !important');
        }
    }
}

/**
 * 색상 hex값을 HSL로 변환
 * @param {string} hex hex 값
 * @returns {object}
 */
function hexToHSL(hex) {
    // hex값이 아닌 값이 들어올 경우
    const regexHex = /^#?([a-fA-F\d]{2})([a-fA-F\d]{2})([a-fA-F\d]{2})$/gi;
    const result = regexHex.exec(hex);
    if (!result) return { h: 0, s: 0, l: 0 };

    const r = parseInt(result[1], 16) / 255;
    const g = parseInt(result[2], 16) / 255;
    const b = parseInt(result[3], 16) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;
    if (max === min) { h = s = 0; }
    else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }
    return { h, s, l };
}

/**
 * Froala Editor - Custom button의 callback 함수
 * @param {object} Object callback 시 필요한 데이터
 * - el : spectrum을 적용할 element
 * - edit : froala editor edit 정보
 * - format : froala editor format 정보
 * - type : 'color'인지 'background-color'인지
 * - initColor : 초기화할 색상
 */
function spectrumForFECallback({ el, edit, format, type, selection, initColor = '' }) {
    edit.off();

    if ($('#color_picker').length !== 0) {
        el.spectrum('hide');
    }
    if ($('#color_picker_selector').length !== 0) {
        el.spectrum('hide');
    }
    // $('#main_pannel_frame').contents().find('#customTextColor-1').append(el);
    $('body').prepend(el);
    const defaultColor = type === 'color' ? initColor : 'transparent';
    el.spectrum({ ...spectrumOption, color: initColor === '' ? defaultColor : initColor });

    redesignSpectrum(el);
    el.on('move.spectrum show.spectrum', (_, color) => {
        const colorString = color ? color.toHexString() : 'transparent';
        // 스포이드 생성
        spoidSpectrum(el, (color) => {
            if (type === 'cell-background-color') {
                format.setBackground(color);
            } else {
                format.applyStyle(type, color);
            }
        });

        redesignSpectrum(el);
        if (type === 'cell-background-color') {
            format.setBackground(colorString);
        } else {
            format.applyStyle(type, colorString);
        }
        
        // 만약 투명일 경우 투명하게 강제 전환
        if (color && color.toRgb().a === 0) {
            if (type === 'cell-background-color') {
                format.setBackground('rgba(0,0,0,0)');
            } else {
                format.applyStyle(type, 'transparent');
            }
            el.spectrum('set', '');
            redesignSpectrum(el);
        }

        customInputValue();
    });
    el.on('hide.spectrum', () => {
        el.spectrum('destroy');
        $('#color_picker').remove();
        $('#color_picker_selector').remove();
        $('.sp-container').remove();
        edit.on();
    });

    el.spectrum('show');

    // color_picker_selector dragable
    if ($('.sp-container').length) {
        $('#color_picker_selector_header').css('cursor', 'move');
        $('.sp-container')[0].id = 'color_picker_selector';
        dragElement($('#color_picker_selector')[0]);
    }
}

/**
 * Froala Editor - Custom button의 refresh 함수
 * @param {HTMLElement} el CSS를 적용할 element
 * @param {object} position custom button의 position 정보
 * @param {boolean} isFirst 첫 출력인지
 */
function spectrumForFERefresh(el, position) {
    let x = Math.round(position.x);
    const y = Math.round(position.y);
    const width = Math.round(position.width);
    const height = Math.round(position.height);
    el.css({
        position: 'absolute',
        top: `${y + 50}px`,
        left: `${x - 200}px`,
        transform: `translate(-${width / 2}px, -${height / 2}px)`,
    });
}

/**
 * params로 받는 element를 드래그 가능하게 만드는 함수
 * @param {HTMLElement} el 드래그 가능하게 할 element
 */
function dragElement(el) {
    var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    if ($(`#${el.id}_header`).length) {
        $(`#${el.id}_header`).on('mousedown', dragMouseDown);
    } else {
        el.onmousedown = dragMouseDown;
    }
  
    function dragMouseDown(e) {
      e = e || window.event;
      e.preventDefault();
      
      pos3 = e.clientX;
      pos4 = e.clientY;
      document.onmouseup = closeDragElement;
      document.onmousemove = elementDrag;
    }
  
    function elementDrag(e) {
      e = e || window.event;
      e.preventDefault();
      
      pos1 = pos3 - e.clientX;
      pos2 = pos4 - e.clientY;
      pos3 = e.clientX;
      pos4 = e.clientY;
      
      el.style.top = (el.offsetTop - pos2) + "px";
      el.style.left = (el.offsetLeft - pos1) + "px";
    }
  
    function closeDragElement() {
      document.onmouseup = null;
      document.onmousemove = null;
    }
  }

  //스펙트럼 삭제
  function spectrumDestroy() {
    $(".sp-header .closeBtn").trigger('click');   
  }