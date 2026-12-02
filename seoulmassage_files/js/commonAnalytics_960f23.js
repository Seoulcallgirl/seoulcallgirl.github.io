/** @var object 구글애널리틱스 로그인·회원가입 제공 방식 */
const GOOGLE_ANALYTICS_LOGIN_PROVIDER = { 'al': 'apple', 'ck': 'clickn', 'fo': 'facebook', 'gl': 'google', 'ka': 'kakao', 'ne': 'naver' };
/** @var object 구글애널리틱스 이벤트 옵션 기본값 */
const DEFAULT_GOOGLE_ANALYTICS_OPTIONS = {};
/** @var int 구글애널리틱스 주문 배송비 기본값 */
const DEFAULT_GOOGLE_ANALYTICS_ORDER_SHIPPING = 0;
/** @var string 구글애널리틱스 주문 트랙잭션 아이디 기본값 */
const DEFAULT_GOOGLE_ANALYTICS_ORDER_TRANSACTION_ID = '';
/** @var string 구글애널리틱스 주문 지불 방식 기본값 */
const DEFAULT_GOOGLE_ANALYTICS_PAYMENT_TYPE = '';
/** @var string 구글애널리틱스 상품 화폐 단위 기본값 */
const DEFAULT_GOOGLE_ANALYTICS_PRODUCT_CURRENCY = '원';
/** @var array 구글애널리틱스 상품 정보 기본값 */
const DEFAULT_GOOGLE_ANALYTICS_PRODUCT_ITEMS = [{}];
/** @var int 구글애널리틱스 상품 가격 기본값 */
const DEFAULT_GOOGLE_ANALYTICS_PRODUCT_VALUE = 0;

const DEFAULT_GOOGLE_ADS_PRODUCT_CURRENCY = 'KRW';
/** @var object 네이버 프리미엄 로그분석 전환값 유형 */
const WCS_TRANS_MAPPING = { 'purchase': '1', 'sign_up': '2', 'add_to_cart': '3', 'lead': '4' };

/* 네이버 프리미엄 로그분석 전환값 설정 */
function setNaverNasaCnv(type, value) {
    if (typeof GLOBAL_NAVER_KEYWORD_AUTO_TRACKING == 'undefined') {
        return false;
    }

    if (typeof GLOBAL_NAVER_KEYWORD_AUTO_TRACKING.enable == 'undefined') {
        return false;
    }

    if (GLOBAL_NAVER_KEYWORD_AUTO_TRACKING.enable == 'N') {
        return false;
    }

    // 초기화
    if (!_nasa) var _nasa = {};

    _nasa["cnv"] = wcs.cnv(type, value);
    wcs_do(_nasa);
}



function gtag_reporfunctiont_conversion(url) {

    return false;
}


/***
 * 구글 애즈 전환추적 이벤트 처리
 * 
 * @param string eventType 이벤트 종류
 */
function googleAdsAutoTrackingEvent(eventType, additions) {
    if (typeof GLOBAL_GOOGLE_ADS_AUTO_TRACKING_CONFIG === 'undefined' || typeof GLOBAL_GOOGLE_ADS_AUTO_TRACKING_LIST === 'undefined') {
        return false
    }
    if (GLOBAL_GOOGLE_ADS_AUTO_TRACKING_LIST.hasOwnProperty(eventType) === true) {
        $.each(GLOBAL_GOOGLE_ADS_AUTO_TRACKING_LIST[eventType], (idx, i) => {
            if(i.enable === 'N'){
                return true;
            }
            let options = { 'send_to': i.google_ads_tracking_label }
            Object.assign(options, additions);
            switch (eventType) {
                case 'add_to_cart':
                    break;
                case 'begin_checkout':
                    options.currency = DEFAULT_GOOGLE_ADS_PRODUCT_CURRENCY
                    break;
                case 'purchase':
                    options.currency = DEFAULT_GOOGLE_ADS_PRODUCT_CURRENCY
                    break;
                default:
                    break;
            }
            gtag('event', 'conversion', options);
        });
    }
}



/***
 * 구글 애널리스틱 4 이벤트 처리
 * 
 * @param string eventType 이벤트 종류
 * @param array options 이벤트별 매개변수
 * @param string tagging 태그 종류
 */
function googleAnalyticsEvent(eventType, options, tagging = 'event') {
    let sendGtag = false;
    if (typeof GOOGLE_ANALYTICS_CONFIG !== 'undefined') {
        if (GOOGLE_ANALYTICS_CONFIG.status === 'Y') {
            let commerceTrackingEventTypeList = [
                'add_payment_info',
                'add_shipping_info',
                'add_to_cart',
                'add_to_wishlist',
                'begin_checkout',
                'purchase',
                'refund',
                'remove_from_cart',
                'view_cart',
                'view_item',
            ];
            if (GOOGLE_ANALYTICS_CONFIG.enable_commerce_tracking === 'Y') {
                sendGtag = true;
            } else {
                if (commerceTrackingEventTypeList.includes(eventType) === false) {
                    sendGtag = true;
                }
            }

            if (sendGtag === true) {
                gtag(tagging, eventType, options);
            }
        }
    }
}

/**
 * 구글 애널리틱스 SNS 로그인 이벤트 처리
 * 
 * @param {Object} queryString 
 */
function googleAnalyticsSocialLoginEvent(queryString) {
    if (Object.keys(queryString).includes('lpr') === true) {
        googleAnalyticsEvent('login', { method: GOOGLE_ANALYTICS_LOGIN_PROVIDER[queryString.lpr] });
    }
}

/**
 * 구글 애널리틱스 공유하기 방식 추출
 * 
 * @description snsShare.js 에서 클릭한 SNS 공유 이벤트에 따라 플랫폼 추출
 * - 개별적으로 동작하는 카카오톡, 카카오스토리, 클립보드는 예외
 * @param {*} extractList 추출할 플랫폼 URL 객체
 * @param {*} target 공유 URL
 */
function googleAnalyticsExtractShareTarget(extractList, target) {
    for (const key in extractList) {
        if (Object.hasOwnProperty.call(extractList, key)) {
            if (target.includes(extractList[key])) {
                return key;
            }
        }
    }

    // 해당하는 값이 없는 경우
    return null;
}

/**
 * 구글 애널리틱스 공유하기 종류 추출
 */
function googleAnalyticsExtractShareContentType() {
    let contentType = '';
    if (location.pathname.includes('products')) {
        contentType = '상품';
    } else {
        contentType = '게시글';
    }

    return contentType;
}

/**
 * 구글 애널리틱스 상품 옵션 정보 생성
 * 
 * @param {*} eventType 이벤트 종류
 * @param {*} params 상품 정보
 */
function googleAnalyticsItemOptionCreate(eventType, params) {
    let options = {};
    if (eventType === 'view_item') { // 상품 조회 페이지 이벤트
        options = __googleAnalyticsItemOptionCreateForViewItem(params);
    } else if (eventType === 'add_to_cart') { // 상품 장바구니 담기 이벤트
        options = __googleAnalyticsItemOptionCreateForAddToCart(params);
    } else if (eventType === 'view_cart') { // 상품 장바구니 조회 페이지 이벤트
        options = __googleAnalyticsItemOptionCreateForViewCart(params);
    } else if (eventType === 'remove_from_cart') { // 상품 장바구니 삭제 이벤트
        options = __googleAnalyticsItemOptionCreateForRemoveFromCart(params);
    } else if (eventType === 'begin_checkout') { // 주문 페이지 조회 이벤트
        options = __googleAnalyticsItemOptionCreateForBeginCheckout(params);
    } else if (eventType === 'add_shipping_info') { // 배송지 정보 추가 이벤트
        options = __googleAnalyticsItemOptionCreateForAddShippingInfo(params);
    } else if (eventType === 'add_payment_info') { // 주문 처리 이벤트
        options = __googleAnalyticsItemOptionCreateForAddPaymentInfo(params);
    } else if (eventType === 'purchase') { // 주문 완료 페이지 이벤트
        options = __googleAnalyticsItemOptionCreateForPurchase(params);
    } else if (eventType === 'refund') { // 주문 환불 이벤트
        options = __googleAnalyticsItemOptionCreateForRefund(params);
    } else if (eventType === 'add_to_wishlist') { // 위시리스트 추가 이벤트
        // TODO 위시리스트 기능 추가시 구현
    }

    return options;
}

/**
 * 구글 애널리틱스 제품 보기 정보 가공
 * 
 * @param {*} params 상품 정보
 * @returns {object}
 */
function __googleAnalyticsItemOptionCreateForViewItem(params) {
    let options = DEFAULT_GOOGLE_ANALYTICS_OPTIONS;
    let product_currency = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_CURRENCY;
    let product_value = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_VALUE;
    let product_items = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_ITEMS;

    // 상품 화폐 단위
    if (Object.keys(params).includes('currency')) {
        if (Object.keys(params.currency).includes('text')) {
            product_currency = params.currency.text;
        }
    }

    // 상품 판매가격(옵션가 포함x)
    if (Object.keys(params).includes('productDisplay')) {
        if (Object.keys(params.productDisplay).includes('sale_price')) {
            product_value = Number(params.productDisplay.sale_price);
        }
    }

    if (Object.keys(params).includes('productUnits')) {
        let productOptions = params.productUnits;
        let idx = 0;
        for (i in productOptions) {
            let _item_display_seq = 0;
            let _item_name = '';
            let _item_quantity = 0;
            let _item_price = 0;

            // 상품 고유 아이디
            if (Object.keys(productOptions[i]).includes('product_display_seq')) {
                _item_display_seq = productOptions[i].product_display_seq;
            }

            // 상품명
            if (Object.keys(productOptions[i]).includes('name')) {
                _item_name = productOptions[i].name;
                if (Object.keys(productOptions[i]).includes('attrs') && productOptions[i].attrs !== null) {
                    let _item_attr_name = '';
                    for (j in productOptions[i].attrs) {
                        let attr = JSON.parse(productOptions[i].attrs[j].value);
                        _item_attr_name += attr.value + ' / ';
                    }

                    if (_item_attr_name !== '') {
                        _item_name = _item_attr_name;
                    }
                }
            }

            // 상품 수량
            if (Object.keys(productOptions[i]).includes('quantity')) {
                _item_quantity = Number(productOptions[i].quantity);
            }

            // 상품 원가격
            if (Object.keys(productOptions[i]).includes('price')) {
                _item_price = Number(productOptions[i].price);
            }

            product_items[idx] = {
                item_id: _item_display_seq,
                item_name: _item_name,
                quantity: _item_quantity,
                price: _item_price,
            };

            idx++;
        }
    }

    options = {
        currency: product_currency,
        value: product_value,
        items: product_items,
    };

    return options;
}

/**
 * 구글 애널리틱스 제품 장바구니 추가 정보 가공
 * 
 * @param {*} params 상품 정보
 * @returns {object}
 */
function __googleAnalyticsItemOptionCreateForAddToCart(params) {
    let options = DEFAULT_GOOGLE_ANALYTICS_OPTIONS;
    let product_currency = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_CURRENCY;
    let product_value = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_VALUE;
    let product_items = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_ITEMS;

    // 상품 화폐 단위
    if (Object.keys(params).includes('currency')) {
        if (Object.keys(params.currency).includes('text')) {
            product_currency = params.currency.text;
        }
    }

    if (Object.keys(params).includes('add_item')) {
        if (Array.isArray(params.add_item)) {
            let totalProductPrice = 0;
            let idx = 0;
            let _quantityTmps = [];
            for (l in params.add_item) {
                if (params.add_item[l].name === 'quantity[]') {
                    _quantityTmps.push(params.add_item[l].value);
                }
            }

            for (j in params.add_item) {
                let _item_display_seq = 0;
                let _item_name = '';
                let _item_quantity = 0;
                let _item_price = 0;

                if (Object.keys(params.add_item[j]).includes('name')) {
                    // 총 상품 금액
                    if (params.add_item[j].name === 'price[]') {
                        totalProductPrice += Number(params.add_item[j].value);
                    }

                    // 상품 정보
                    if (params.add_item[j].name === 'product_unit_seq[]') {
                        if (Object.keys(params).includes('productUnits')) {
                            for (k in params.productUnits) {
                                if (Object.keys(params.productUnits[k]).includes('product_unit_seq')) {
                                    if (params.add_item[j].value == params.productUnits[k].product_unit_seq) {
                                        // 상품 고유 아이디
                                        if (Object.keys(params.productUnits[k]).includes('product_display_seq')) {
                                            _item_display_seq = params.productUnits[k].product_display_seq;
                                        }
                                        // 상품 원가격
                                        if (Object.keys(params.productUnits[k]).includes('price')) {
                                            _item_price = Number(params.productUnits[k].price);
                                        }
                                        // 상품명
                                        if (Object.keys(params.productUnits[k]).includes('attrs') && params.productUnits[k].attrs !== null) {
                                            let _item_attr_name = '';
                                            for (h in params.productUnits[k].attrs) {
                                                let attr = JSON.parse(params.productUnits[k].attrs[h].value);
                                                _item_attr_name += attr.value + ' / ';
                                            }

                                            if (_item_attr_name !== '') {
                                                _item_name = _item_attr_name;
                                            }
                                        }
                                        // 상품 수량
                                        if (_quantityTmps.length > 0) {
                                            _item_quantity = Number(_quantityTmps[idx]);
                                        }

                                        product_items[idx] = {
                                            item_id: _item_display_seq,
                                            item_name: _item_name,
                                            quantity: _item_quantity,
                                            price: _item_price,
                                        };
                                        idx++;
                                    }
                                }
                            }
                        }
                    }
                }
            }
            product_value = totalProductPrice;
        }
    }

    options = {
        currency: product_currency,
        value: product_value,
        items: product_items,
    };

    return options;
}

/**
 * 구글 애널리틱스 제품 장바구니 보기 정보 가공
 * 
 * @param {*} params 상품 정보
 * @returns {object}
 */
function __googleAnalyticsItemOptionCreateForViewCart(params) {
    let cartProducts = {};
    let options = DEFAULT_GOOGLE_ANALYTICS_OPTIONS;
    let product_currency = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_CURRENCY;
    let product_value = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_VALUE;
    let product_items = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_ITEMS;

    if (Object.keys(params).includes('data')) {
        // 상품 화폐 단위
        if (Object.keys(params.data).includes('currency')) {
            if (Object.keys(params.data.currency).includes('text')) {
                product_currency = params.data.currency.text;
            }
        }

        // 가격 합계는 (가격*수량), 배송비 또는 세금 미포함
        if (Object.keys(params.data).includes('sum_product_price')) {
            product_value = Number(params.data.sum_product_price);
        }

        // 장바구니 상품 정보
        if (Object.keys(params.data).includes('carts')) {
            if (params.data.carts[1] != undefined) {
                if (Object.keys(params.data.carts[1]).includes('products')) {
                    cartProducts = params.data.carts[1].products;
                    let idx = 0;
                    for (i in cartProducts) {
                        let _item_display_seq = 0;
                        let _item_name = '';
                        let _item_quantity = 0;
                        let _item_price = 0;

                        // 상품 고유 아이디
                        if (Object.keys(cartProducts[i]).includes('product_display_seq')) {
                            _item_display_seq = cartProducts[i].product_display_seq;
                        }

                        // 상품명
                        if (Object.keys(cartProducts[i]).includes('display_name')) {
                            _item_name = cartProducts[i].display_name;
                            if (Object.keys(cartProducts[i]).includes('attrs') && cartProducts[i].attrs !== null) {
                                let _item_attr_name = '';
                                for (j in cartProducts[i].attrs) {
                                    let attr = JSON.parse(cartProducts[i].attrs[j].value);
                                    _item_attr_name += attr.value + ' / ';
                                }

                                if (_item_attr_name !== '') {
                                    _item_name = _item_attr_name;
                                }
                            }
                        }

                        // 상품 수량
                        if (Object.keys(cartProducts[i]).includes('quantity')) {
                            _item_quantity = Number(cartProducts[i].quantity);
                        }

                        // 상품 원가격
                        if (Object.keys(cartProducts[i]).includes('price')) {
                            _item_price = Number(cartProducts[i].price);
                        }

                        product_items[idx] = {
                            item_id: _item_display_seq,
                            item_name: _item_name,
                            quantity: _item_quantity,
                            price: _item_price,
                        };

                        idx++;
                    }
                }
            }
        }

        options = {
            currency: product_currency,
            value: product_value,
            items: product_items,
        };
    }

    return options;
}

/**
 * 구글 애널리틱스 제품 장바구니 삭제 정보 가공
 * @description 장바구니 보기와 매개변수 및 가공 방식이 비슷하나
 * 선택된 장바구니 상품 순번만 product_items 로 가공 처리.
 * @param {*} params 상품 정보
 * @returns {object}
 */
function __googleAnalyticsItemOptionCreateForRemoveFromCart(params) {
    let cartProducts = {};
    let options = DEFAULT_GOOGLE_ANALYTICS_OPTIONS;
    let product_currency = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_CURRENCY;
    let product_value = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_VALUE;
    let product_items = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_ITEMS;

    if (Object.keys(params).includes('list_product_cart_seq')) {
        let list_product_cart_seq = params.list_product_cart_seq;
        if (list_product_cart_seq.length > 0) {
            if (Object.keys(params).includes('data')) {
                // 상품 화폐 단위
                if (Object.keys(params.data).includes('currency')) {
                    if (Object.keys(params.data.currency).includes('text')) {
                        product_currency = params.data.currency.text;
                    }
                }

                // 장바구니 상품 정보
                if (Object.keys(params.data).includes('carts')) {
                    if (params.data.carts[1] !== undefined || params.data.carts[1] !== '') {
                        if (Object.keys(params.data.carts[1]).includes('products')) {
                            cartProducts = params.data.carts[1].products;
                            let idx = 0;

                            for (i in cartProducts) {
                                for (k in list_product_cart_seq) {
                                    if (list_product_cart_seq[k] == cartProducts[i].product_cart_seq) {
                                        let _item_display_seq = 0;
                                        let _item_name = '';
                                        let _item_quantity = 0;
                                        let _item_price = 0;

                                        // 상품 고유 아이디
                                        if (Object.keys(cartProducts[i]).includes('product_display_seq')) {
                                            _item_display_seq = cartProducts[i].product_display_seq;
                                        }

                                        // 상품명
                                        if (Object.keys(cartProducts[i]).includes('display_name')) {
                                            _item_name = cartProducts[i].display_name;
                                            if (Object.keys(cartProducts[i]).includes('attrs') && cartProducts[i].attrs !== null) {
                                                let _item_attr_name = '';
                                                for (j in cartProducts[i].attrs) {
                                                    let attr = JSON.parse(cartProducts[i].attrs[j].value);
                                                    _item_attr_name += attr.value + ' / ';
                                                }

                                                if (_item_attr_name !== '') {
                                                    _item_name = _item_attr_name;
                                                }
                                            }
                                        }

                                        // 상품 수량
                                        if (Object.keys(cartProducts[i]).includes('quantity')) {
                                            _item_quantity = Number(cartProducts[i].quantity);
                                        }

                                        // 상품 원가격
                                        if (Object.keys(cartProducts[i]).includes('price')) {
                                            _item_price = Number(cartProducts[i].price);
                                            // 가격 합계는 (가격*수량), 배송비 또는 세금 미포함
                                            product_value += (Number(_item_price) * _item_quantity);
                                        }

                                        product_items[idx] = {
                                            item_id: _item_display_seq,
                                            item_name: _item_name,
                                            quantity: _item_quantity,
                                            price: _item_price,
                                        };

                                        idx++;
                                    }
                                }
                            }
                        }
                    }
                }

                options = {
                    currency: product_currency,
                    value: product_value,
                    items: product_items,
                };
            }
        }
    }

    return options;
}

/**
 * 구글 애널리틱스 고객이 주문 시작시 정보 가공
 * 
 * @param {*} params 상품 정보
 * @returns {object}
 */
function __googleAnalyticsItemOptionCreateForBeginCheckout(params) {
    let options = DEFAULT_GOOGLE_ANALYTICS_OPTIONS;
    let product_currency = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_CURRENCY;
    let product_value = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_VALUE;
    let product_items = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_ITEMS;

    if (Object.keys(params).includes('data')) {
        // 상품 화폐 단위
        if (Object.keys(params.data).includes('currency')) {
            if (Object.keys(params.data.currency).includes('text')) {
                product_currency = params.data.currency.text;
            }
        }

        // 가격 합계는 (가격*수량), 배송비 또는 세금 미포함
        if (Object.keys(params.data).includes('sum_product_price')) {
            let sumProductPrice = params.data.sum_product_price;
            product_value = Number(sumProductPrice.replace(/\,/g, ''));
        }

        // 장바구니 상품 정보
        if (Object.keys(params.data).includes('carts')) {
            if (params.data.carts[1] != undefined) {
                if (Object.keys(params.data.carts[1]).includes('products')) {
                    cartProducts = params.data.carts[1].products;
                    let idx = 0;
                    for (i in cartProducts) {
                        let _item_display_seq = 0;
                        let _item_name = '';
                        let _item_quantity = 0;
                        let _item_price = 0;

                        // 상품 고유 아이디
                        if (Object.keys(cartProducts[i]).includes('product_display_seq')) {
                            _item_display_seq = cartProducts[i].product_display_seq;
                        }

                        // 상품명
                        if (Object.keys(cartProducts[i]).includes('display_name')) {
                            _item_name = cartProducts[i].attrs_text;
                            // if (Object.keys(cartProducts[i]).includes('attrs')) {
                            //     let _item_attr_name = '';
                            //     for (j in cartProducts[i].attrs) {
                            //         let attr = JSON.parse(cartProducts[i].attrs[j].value);
                            //         _item_attr_name += attr.value + ' / ';
                            //     }

                            //     if (_item_attr_name !== '') {
                            //         _item_name = _item_attr_name;
                            //     }
                            // }
                        }

                        // 상품 수량
                        if (Object.keys(cartProducts[i]).includes('quantity')) {
                            _item_quantity = Number(cartProducts[i].quantity);
                        }

                        // 상품 원가격
                        if (Object.keys(cartProducts[i]).includes('price')) {
                            _item_price = Number(cartProducts[i].price);
                        }

                        product_items[idx] = {
                            item_id: _item_display_seq,
                            item_name: _item_name,
                            quantity: _item_quantity,
                            price: _item_price,
                        };

                        idx++;
                    }
                }
            }
        }

        options = {
            currency: product_currency,
            value: product_value,
            items: product_items,
        };
    }

    return options;
}

/**
 * 구글 애널리틱스 고객 배송 정보 가공
 * 
 * @deprecated 사용x
 * @param {*} params 상품 정보
 * @returns {object}
 */
function __googleAnalyticsItemOptionCreateForAddShippingInfo(params) {
    let options = DEFAULT_GOOGLE_ANALYTICS_OPTIONS;
    let product_currency = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_CURRENCY;
    let product_value = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_VALUE;
    let product_items = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_ITEMS;

    return options;
}

/**
 * 구글 애널리틱스 주문서 등록 가공
 * 
 * @param {*} params 상품 정보
 * @returns 
 */
function __googleAnalyticsItemOptionCreateForAddPaymentInfo(params) {
    let options = DEFAULT_GOOGLE_ANALYTICS_OPTIONS;
    let product_currency = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_CURRENCY;
    let product_value = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_VALUE;
    let product_items = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_ITEMS;
    let payment_type = DEFAULT_GOOGLE_ANALYTICS_PAYMENT_TYPE;

    if (Object.keys(params).includes('opt')) {
        // 상품 화폐 단위
        if (Object.keys(params.opt).includes('currency')) {
            if (Object.keys(params.opt.currency).includes('text')) {
                product_currency = params.opt.currency.text;
            }
        }
    }

    if (Object.keys(params).includes('data')) {
        // 결제 방식
        if (Object.keys(params.data).includes('method')) {
            payment_type = params.data.method;
        }

        // 주문 상품 정보
        if (Object.keys(params.data).includes('product_units')) {
            if (params.data.product_units != undefined) {
                let productUnits = params.data.product_units;
                let idx = 0;
                for (i in productUnits) {
                    let _item_display_seq = 0;
                    let _item_name = '';
                    let _item_quantity = 0;
                    let _item_price = 0;

                    // 상픔 고유번호
                    if (Object.keys(productUnits[i]).includes('product_display_seq')) {
                        _item_display_seq = productUnits[i].product_display_seq;
                    }

                    // 상품명
                    if (Object.keys(productUnits[i]).includes('name')) {
                        _item_name = productUnits[i].name;
                        if (Object.keys(productUnits[i]).includes('attrs') && productUnits[i].attrs !== null) {
                            let _item_attr_name = '';
                            _item_attr_name = JSON.parse(productUnits[i].attrs);
                            _item_name = _item_attr_name.join(' / ');
                        }
                    }

                    // 상품 수량
                    if (Object.keys(productUnits[i]).includes('quantity')) {
                        _item_quantity = Number(productUnits[i].quantity);
                    }

                    // 상품 가격
                    if (Object.keys(productUnits[i]).includes('price')) {
                        _item_price = Number(productUnits[i].price);
                        // 가격 합계는 (가격*수량), 배송비 또는 세금 미포함
                        product_value += Number(_item_price * _item_quantity);
                    }

                    product_items[idx] = {
                        item_id: _item_display_seq,
                        item_name: _item_name,
                        quantity: _item_quantity,
                        price: _item_price,
                    };

                    idx++;
                }
            }
        }

        options = {
            currency: product_currency,
            value: product_value,
            payment_type: payment_type,
            items: product_items,
        };
    }

    return options;
}

/**
 * 구글 애널리틱스 주문 완료 정보 가공
 * 
 * @param {*} params 상품 정보
 * @returns {object} 
 */
function __googleAnalyticsItemOptionCreateForPurchase(params) {
    let options = DEFAULT_GOOGLE_ANALYTICS_OPTIONS;
    let product_currency = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_CURRENCY;
    let product_value = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_VALUE;
    let product_items = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_ITEMS;
    let order_transaction_id = DEFAULT_GOOGLE_ANALYTICS_ORDER_TRANSACTION_ID;
    let order_shipping = DEFAULT_GOOGLE_ANALYTICS_ORDER_SHIPPING;

    if (Object.keys(params).includes('opt')) {
        let opt = params.opt;
        // 상품 화폐 단위
        if (Object.keys(opt).includes('currency')) {
            if (Object.keys(opt.currency).includes('text')) {
                product_currency = opt.currency.text;
            }
        }
    }
    if (Object.keys(params).includes('data')) {
        if (Object.keys(params.data).includes('amounts')) {
            let amounts = params.data.amounts;
            // 상품 배송비
            if (Object.keys(amounts).includes('total_fee_price')) {
                order_shipping = Number(amounts.total_fee_price);
            }
        }

        if (Object.keys(params.data).includes('order')) {
            let order = params.data.order;
            // 트랜잭션 아이디
            if (Object.keys(order).includes('order_code')) {
                order_transaction_id = order.order_code;
            }
        }

        if (Object.keys(params.data).includes('order_shippings')) {
            for (i in params.data.order_shippings) {
                if (Object.keys(params.data.order_shippings[i]).includes('order_product_units')) {
                    if (params.data.order_shippings[i].order_product_units.length > 0) {
                        let idx = 0;
                        for (j in params.data.order_shippings[i].order_product_units) {
                            let order_product_units = params.data.order_shippings[i].order_product_units[j];
                            let _item_display_seq = 0;
                            let _item_name = '';
                            let _item_quantity = 0;
                            let _item_price = 0;

                            // 상품 아이디
                            if (Object.keys(order_product_units).includes('product_display_seq')) {
                                _item_display_seq = order_product_units.product_display_seq;
                            }

                            // 상품명
                            if (Object.keys(order_product_units).includes('name')) {
                                _item_name = order_product_units.name;
                                if (Object.keys(order_product_units).includes('attrs') && order_product_units.attrs !== null) {
                                    let _item_attr_name = '';
                                    _item_attr_name = JSON.parse(order_product_units.attrs);
                                    _item_name = _item_attr_name.join(' / ');
                                }
                            }

                            // 상품 수량
                            if (Object.keys(order_product_units).includes('quantity')) {
                                _item_quantity = Number(order_product_units.quantity);
                            }

                            // 상품 가격
                            if (Object.keys(order_product_units).includes('price')) {
                                _item_price = Number(order_product_units.price);
                                product_value += Number(_item_price * _item_quantity);
                            }

                            product_items[idx] = {
                                item_id: _item_display_seq,
                                item_name: _item_name,
                                quantity: _item_quantity,
                                price: _item_price,
                            };

                            idx++;
                        }
                    }
                }
            }
        }
    }

    options = {
        currency: product_currency,
        value: product_value,
        transaction_id: order_transaction_id,
        shipping: order_shipping,
        items: product_items,
    };

    return options;
}

/**
 * 구글 애널리틱스 환불 처리 정보 가공
 * 
 * @param {*} params 상품 정보
 * @returns {object}
 */
function __googleAnalyticsItemOptionCreateForRefund(params) {
    let options = DEFAULT_GOOGLE_ANALYTICS_OPTIONS;
    let product_currency = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_CURRENCY;
    let product_value = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_VALUE;
    let product_items = DEFAULT_GOOGLE_ANALYTICS_PRODUCT_ITEMS;
    let order_transaction_id = DEFAULT_GOOGLE_ANALYTICS_ORDER_TRANSACTION_ID;
    let order_shipping = DEFAULT_GOOGLE_ANALYTICS_ORDER_SHIPPING;
    let order_total_fee_price = 0;

    if (Object.keys(params).includes('opt')) {
        let opt = params.opt;
        // 상품 화폐 단위
        if (Object.keys(opt).includes('currency')) {
            if (Object.keys(opt.currency).includes('text')) {
                product_currency = opt.currency.text;
            }
        }
    }

    if (Object.keys(params).includes('refund_order')) {
        let refund_order = params.refund_order;
        // 트랜잭션 아이디
        if (Object.keys(refund_order).includes('order_codes')) {
            if (refund_order.order_codes.length > 0) {
                // purchase 이벤트와 동일한 트랜잭션 아이디
                order_transaction_id = refund_order.order_codes[0];
            }
        }

        // 환불 처리 상품 주문 코드(기준점)
        if (Object.keys(refund_order).includes('order_product_unit_codes')) {
            if (refund_order.order_product_unit_codes.length > 0) {
                let idx = 0;
                for (i in refund_order.order_product_unit_codes) {
                    if (Object.keys(params).includes('claim_order_list')) {
                        let claim_order_list = params.claim_order_list;
                        if (Object.keys(claim_order_list).includes('order_shippings')) {
                            let order_shippings = claim_order_list.order_shippings[0];
                            // 
                            order_total_fee_price = Number(order_shippings.total_fee_price);
                            if (Object.keys(order_shippings).includes('order_product_units')) {
                                let order_product_units = order_shippings.order_product_units;

                                for (j in order_product_units) {
                                    let _item_display_seq = 0;
                                    let _item_name = '';
                                    let _item_quantity = 0;
                                    let _item_price = 0;
                                    // 환불 요청 주문 상품 코드와 전체 주문 상품 코드 비교
                                    if (order_product_units[j].order_product_unit_code == refund_order.order_product_unit_codes[i]) {
                                        // 상품 아이디
                                        if (Object.keys(order_product_units[j]).includes('product_display_seq')) {
                                            _item_display_seq = order_product_units[j].product_display_seq;
                                        }

                                        // 상품명
                                        if (Object.keys(order_product_units[j]).includes('name')) {
                                            _item_name = order_product_units[j].name;
                                            if (Object.keys(order_product_units[j]).includes('attrs') && order_product_units[j].attrs !== null) {
                                                let _item_attr_name = '';
                                                _item_attr_name = JSON.parse(order_product_units[j].attrs);
                                                _item_name = _item_attr_name.join(' / ');
                                            }
                                        }

                                        // 상품 수량
                                        if (Object.keys(order_product_units[j]).includes('quantity')) {
                                            _item_quantity = Number(order_product_units[j].quantity);
                                        }

                                        // 상품 가격
                                        if (Object.keys(order_product_units[j]).includes('price')) {
                                            _item_price = Number(order_product_units[j].price);
                                            product_value += Number(_item_price * _item_quantity);
                                        }

                                        product_items[idx] = {
                                            item_id: _item_display_seq,
                                            item_name: _item_name,
                                            quantity: _item_quantity,
                                            price: _item_price,
                                        };

                                        idx++;
                                    }
                                }
                            }
                        }
                    }
                }
                // 전체 환불인 경우 배송비 포함
                if (Number(refund_order.total_refund_price) == (product_value + order_total_fee_price)) {
                    order_shipping = order_total_fee_price;
                }
            }
        }
    }

    options = {
        currency: product_currency,
        value: product_value,
        transaction_id: order_transaction_id,
        shipping: order_shipping,
        items: product_items,
    };

    return options;
}