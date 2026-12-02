const HEADER_OPTION_DATA = {
    "addDate": "",
    "menu_list_method": "admin",
    "logo_type": "image",
    "logo_image_size": "",
    "logo_mobile_image_size": "45",
    "logo_text": "clickn",
    "logo_font_size": "24",
    "logo_font_family": "",
    "logo_color": "#000000",
    "logo_mobile_font_size": "24",
    "is_logo":"yes",
    "is_menu":"yes"
}

const FOOTER_OPTION_DATA = {
    "addDate": ""
}

const FLOATING_MENU_DEFAULT_DATA = {
    content_type1: "floatingMenu",
    content_type2: "floatingMenu-type-A",
    module_parents: "floatingMenu_001",
    module_content_datas: null,
    floating_menus: [
        { sort: 1, name: "위로",         type: "top",       image: null, url: null },
        { sort: 2, name: "톡톡",         type: "naverTalk", image: null, url: null },
        { sort: 3, name: "아래로",        type: "bottom",    image: null, url: null },
    ],
    module_options: {
        position: "bottom",
        font_color: "#000",
        font_bold_enabled: "false",
        font_family: "Pretendard",
        font_size: "13px",
        background_color: "#fff",
        background_opacity_enabled: "false",
        background_opacity: "",
        border_color: "#C6D2DC",
        border_bold_enabled: "false",
        accent_font_color: "#000",
        accent_background_color: "#fff",
        accent_background_opacity_enabled: "false",
        accent_background_opacity: "",
        accent_border_color: "#C6D2DC",
        accent_border_bold_enabled: "false",
    },
    is_floating_menu_visible: "no",
}

// 하단 플로팅 블록 기본 데이터 (최초/공통설정 활성화 시) — floatingMenu(FLOATING_MENU_DEFAULT_DATA)와
// 동일하게 기본 옵션값을 module_options 에 직접 인라인한다(별도 BASE_OPTIONS 상수 없음).
// 템플릿 변경 시 floatingBannerBlock.js::setLayoutData() 도 base merge 없이 data.module_options 를
// 그대로 쓰므로, 향후 백엔드 카탈로그(design/floating_banner/list)는 템플릿마다 완전한(full) 옵션
// 세트를 내려줘야 한다(차이값만 X) — floatingMenu 백엔드가 이미 이 방식이다.
// phone_text(전화번호, Froala 서식 HTML)는 캔버스에서 직접 수정할 때만 저장된다 — 미설정/빈 값이면
// 고정 기본값 '02-1234-5678'(floatingBannerRender.js::FB_DEFAULT_PHONE_TEXT)로 노출한다 — 관리자 기본설정(co_phone)과 무관(기본값 키 없음).
// 노출 기본값은 비활성 — 최초 설정·기존 사용자 마이그레이션 모두 비활성 (기획 FS-001 POL-004)
const FLOATING_BANNER_DEFAULT_DATA = {
    content_type1: "floatingBanner",
    content_type2: "floatingBanner-type-A",
    module_parents: "floatingBanner_001",
    module_name: "floatingBanner_001",
    module_content_datas: null,
    module_options: {
        cf_seq: "",
        exposure_mode: "always",
        gap: "0",
        logo_src: "",
        font_family: "Pretendard",
        font_size: "14px",
        font_color: "#222222",
        banner_background_color: "#ffffff",
        banner_label_color: "#222222",
        input_background_color: "#ffffff",
        input_line_color: "#c6d2dc",
        button_font_color: "#ffffff",
        button_background_color: "#f58800",
        button_border_color: "#f58800",
        button_active_font_color: "#ffffff",
        button_active_background_color: "#d97400",
        button_active_border_color: "#d97400",
        border_width: "1",
        band_enabled: "no",
        band_text: "지금 문의하시면 상담 혜택을 드립니다.",
        band_background_color: "#000000",
        band_font_color: "#ffffff",
    },
    is_floating_banner_visible: "yes",
};

const DEFAULT_OPTION_DATA = [
    {
        blockType: {isContain: true, items:[]},
        blockType2: {isContain: true, items:[]},
        optionType:"fullsize",
        options: {
            "layout-fullsize": "no"    
        }
    },
    {
        blockType: {isContain: true, items:[]},
        blockType2: {isContain: true, items:[]},
        optionType:"padding",
        options: {
            "padding-top": "0",
            "padding-bottom": "0"
        }
    },
    {
        blockType: {isContain: false, items:["visualVideo", "qrNamecard", "qrOrder"]},
        blockType2: {isContain: true, items:[]},
        optionType:"background",
        options: {
            "background-attachment": "",
            "background-color": "",
            "background-filter": "",
            "background-image": "",
            "background-image-options": ""
        }
    },
    {
        blockType: {isContain: false, items:["slide", "line", "layout", "sourceCode"]},
        blockType2: {isContain: true, items:[]},
        optionType:"animation",
        options: {
            "anim-effect":"",
            "anim-delay": "0",
            "anim-order-delay": "0.1",
            "anim-is-order-delay": "no",
            "anim-duration": "0.5",
            "anim-direction": "bottom",
        }
    },
    {
        blockType: {isContain: true, items:["sourceCode"]},
        blockType2: {isContain: true, items:[]},
        optionType:"sourceCode",
        options: {
            "html": "",
            "css": "",
            "javascript": "",
        }
    },
    {
        blockType: {isContain: true, items:[]},
        blockType2: {isContain: true, items:[]},
        optionType:"blockLink",
        options: {
            "is-link": "no", 
            "block-link-name": "",
        }
    },
    {
        blockType: { isContain: true, items: ["board"] },
        blockType2: { isContain: true, items: ["board-type-A"] },
        optionType: "board",
        options: {
            "board-display-seq": "yes",
            "board-title-seq": "번호",
            "board-display-category": "yes",
            "board-title-category": "분류",
            "board-display-subject": "yes",
            "board-title-subject": "제목",
            "board-display-writer": "yes",
            "board-title-writer": "작성자",
            "board-display-date": "yes",
            "board-title-date": "작성일",
            "board-display-viewcount": "yes",
            "board-title-viewcount": "조회",
            "board-display-like": "no",
            "board-title-like": "좋아요/싫어요",
            "board-paging-type": "number",
            "board-search": "yes",
        },
    },
    {
        blockType: { isContain: true, items: ["board"] },
        blockType2: { isContain: true, items: ["board-type-B"] },
        optionType: "board",
        options: {
            "board-display-seq": "yes",
            "board-display-category": "yes",
            "board-display-image": "yes",
            "board-display-subject": "yes",
            "board-display-content": "yes",
            "board-display-writer": "yes",
            "board-display-date": "yes",
            "board-display-viewcount": "yes",
            "board-display-like": "no",
            "board-paging-type": "number",
            "board-gallery-cols": "3",
            "board-gallery-count": "10",
            "board-search": "yes",
        }
    },
    {
        blockType: { isContain: true, items: ["form"] },
        blockType2: { isContain: true, items: [] },
        optionType: "form",
        options: {
            "form-seq": "",
        }
    },
    {
        blockType: {isContain: true, items:[]},
        blockType2: {isContain: true, items:[]},
        optionType:"etc",
        options: {
            "addDate": ""    
        }
    },
    {
        blockType: { isContain: true, items: ["gallery"] },
        blockType2: { isContain: true, items: [] },
        optionType: "gallery",
        options: {
            "gallery-show-title-desc": "no",
            "gallery-type": "A",            
            "gallery-clickevent": "zoom-in",
        }
    }, 
    {
        blockType: { isContain: true, items: ["gallery"] },
        blockType2: { isContain: true, items: [] },
        blockName: { isContain: true, items: [] },
        optionType: "galleryStyle",
        options: {
            "gallery-style-image-gap": "0",        
        }
    },
    {
        blockType: { isContain: true, items: ["gallery"] },
        blockType2: { isContain: true, items: [] },
        blockName: { isContain: true, items: ["gallery_A002", "gallery_B002"] },
        optionType: "galleryStyle",
        options: {
            "gallery-style-image-gap": "1",        
        }
    },    
    {
        blockType: { isContain: true, items: ["gallery"] },
        blockType2: { isContain: true, items: [] },
        blockName: { isContain: true, items: ["gallery_A003", "gallery_B003"] },
        optionType: "galleryStyle",
        options: {
            "gallery-style-image-gap": "20",
        }
    },
    {
        blockType: { isContain: true, items: ["gallery"] },
        blockType2: { isContain: true, items: [] },
        blockName: { isContain: true, items: ["gallery_B005"] },
        optionType: "galleryStyle",
        options: {
            "gallery-style-image-gap": "100",        
        }
    },
    {
        blockType: { isContain: true, items: ["image"] },
        blockType2: { isContain: true, items: [] },
        blockName: { isContain: false, items: ["image_L003", "image_L004"]},
        optionType: "image",
        options: {
            "image-radius": "0",        
        }
    },
    {
        blockType: { isContain: true, items: ["image"] },
        blockType2: { isContain: true, items: [] },
        blockName: { isContain: true, items: ["image_L003", "image_L004"]},
        optionType: "image",
        options: {
            "image-radius": "100", 
        } 
    }, 
    {     
        blockType: { isContain: true, items: ["builderProductA"] },
        blockType2: { isContain: true, items: [] },
        blockName: { isContain: false, items: ["builderProductA_A004", "builderProductA_A007", "builderProductA_A017", "builderProductA_C003", "builderProductA_C006"]},
        optionType: "product2",
        options: {
            "thumb-effect": "",        
        }
    }
];

//옵션 패널 데이터
const OPTION_PANEL_DATA = {
    "fullsize": {
        "showNum": 1,
        "optionURL": "Common/fullsizeOption",
        "render": "",
        "title": ""
    },

    "padding": {
        "showNum": 2,
        "optionURL": "Common/paddingOption",
        "render": "",
        "title": "상하 여백"
    },
    "background": {
        "showNum": 3,
        "optionURL": "Common/backgroundOption",
        "render": "../Renders/Common/backgroundRender.js",
        "title": "배경",
    },
    "contents": {
        "showNum": 4,
        "optionURL": "Contents/contentsOption",
        "render": "",
        "title": "콘텐츠 설정",
    },
    "product": {
        "showNum": 4,
        "optionURL": "Product/productSettingOption",
        "render": "../Renders/productRender.js",
        "title": "상품 설정",
    },
    "boardRecent": {
        "showNum": 4,
        "optionURL": "Board/boardRecentSettingOption",
        "render": "../Renders/Board/boardRecentRender.js",
        "title": "최근 게시물 설정",
    },
    "board": {
        "showNum": 4,
        "optionURL": "Board/boardSettingOption",
        "render": "../Renders/Board/boardRender.js",
        "title": "게시판 설정",
    },
    "gallery": {
        "showNum": 5,
        "optionURL": "Gallery/gallerySettingOption",
        "render": "../Renders/galleryRender.js",
        "title": "갤러리 설정",
    },

    "galleryStyle": {
        "showNum": 6,
        "optionURL": "Gallery/galleryStyleOption",
        "render": "../Renders/galleryRender.js",
        "title": "스타일 설정",
    },

    "product2": {
        "showNum": 5,
        "optionURL": "Product/productDesignOption",
        "render": "../Renders/productRender.js",
        "title": "상품 디자인",
    },
    "slide": {
        "showNum": 5,
        "optionURL": "Slide/slideContentsOption",
        "render": "../Renders/slideRender.js",
        "title": "슬라이드 콘텐츠",
    },
    "slide2": {
        "showNum": 6,
        "optionURL": "Slide/slideMotionOption",
        "render": "../Renders/slideRender.js",
        "title": "슬라이드 모션",
    },
    "image": {
        "showNum": 5,
        "optionURL": "imageOption",
        "render": "../Renders/imageRender.js",
        "title": "이미지 설정"
    },
    "table": {
        "showNum": 7,
        "optionURL": "tableOption",
        "render": "../Renders/tableRender.js",
        "title": "테이블 설정"
    },
    "moduleStyle": {
        "showNum": 9,
        "optionURL": "Common/moduleStyleOption",
        "render": "../Renders/Common/moduleStyleRender.js",
        "title": "스타일 설정"
    },
    "form": {
        "showNum": 7,
        "optionURL": "formOption",
        "render": "../Renders/formRender.js",
        "title": "컨택폼 설정"
    },
    "video": {
        "showNum": 9,
        "optionURL": "videoOption",
        "render": "../Renders/videoRender.js",
        "title": "동영상 설정"
    },
    "visualVideo": {
        "showNum": 9,
        "optionURL": "visualVideoOption",
        "render": "../Renders/videoRender.js",
        "title": "배경 동영상 설정"
    },
    "map": {
        "showNum": 8,
        "optionURL": "mapOption",
        "render": "../Renders/mapRender.js",
        "title": "지도 설정"
    },
    "button": {
        "showNum": 10,
        "optionURL": "Common/textButtonOption",
        "render": "../Renders/Common/buttonRender.js",
        "title": "버튼 설정"
    },
    "line": {
        "showNum": 8,
        "optionURL": "lineOption",
        "render": "../Renders/lineRender.js",
        "title": "구분선 설정"
    },
    "animation": {
        "showNum": 30,
        "optionURL": "Common/animationOption",
        "render": "../Renders/Common/animationRender.js",
        "title": "애니메이션"
    },
    "copyBlock": {
        "showNum": 40,
        "optionURL": "Common/copyBlockOption",
        "render": "",
        "title": "블록보관함"
    },
    "sourceCode": {
        "showNum": "",
        "optionURL": "",
        "render": "../Renders/codeRender.js",
        "title": ""
    },
    "blockLink": {
        "showNum": 50,
        "optionURL": "Common/blockLinkOption",
        "render": "../Renders/Common/blockLinkRender.js",
        "title": "블록 링크",
        "isToggle": true,
    }
}

const PRODUCT_DETAIL_BLOCK_DATA = {
    "widgets": [
        {
            "categoryNavigation": {}
        },
        {
            "columnsLayout": { 
                "flex": ["0", "1"],
                "widgets": [
                    {
                        "productGallery": {}
                    },
                    [
                        {
                            "productInfo": {}
                        },
                        {
                            "buttonGroup": {}
                        }
                    ]                                                               
                ]
            }
        },
        {
            "productTab": {}
        }
    ]
}

const SkinProductsView = [
    { 
        content_type1: "prodctDetail",
        content_type2: "",
        module_name: "product_spec_0001",
        module_content_datas: { ...PRODUCT_DETAIL_BLOCK_DATA },
        module_parents: "",
        module_layout: "",
        module_contents: "",
    },
    { 
        content_type1: "prodctDetail",
        content_type2: "",
        module_name: "product_spec_0001",
        module_content_datas: { ...PRODUCT_DETAIL_BLOCK_DATA },
        module_parents: "",
        module_layout: "",
        module_contents: "",
    }
]

const GALLERY_STYLE_DATA = {
    "A": {        
        "gallery-style-text-font": "",
        "gallery-style-text-size": "14",
        "gallery-style-text-align": "left",
        "gallery-style-line-clamp": "2",
        "gallery-style-colors": {
            "basic": {
                "color": "#000",
                "background_color": "",
                "border_color": "#3e0c0c",
                "border": [],
                "border_width": "1",
                "border_bold": "no",
                "bold": "no",
                "dim_color": "transparent",
                "dim_gauge": "0",
            },
            "active": {
                "color": "#000",
                "background_color": "",
                "border_color": "#3e0c0c",
                "border": [],
                "border_width": "1",
                "border_bold": "no",
                "bold": "no",
                "dim_color": "#000",
                "dim_gauge": "20",
            },
        },
        "gallery-style-image-gap": "20",
        "gallery-style-image-rounding": "0",
    },
    "B": {       
        "gallery-style-text-font": "",
        "gallery-style-text-size": "14",
        "gallery-style-text-align": "center",
        "gallery-style-line-clamp": "6",
        "gallery-style-colors": {
            "basic": {
                "color": "transparent",
                "background_color": "",
                "border_color": "#ddd",
                "border": [],
                "border_width": "1",
                "border_bold": "no",
                "bold": "no",
                "dim_color": "transparent",
                "dim_gauge": "0",
            },
            "active": {
                "color": "#fff",
                "background_color": "",
                "border_color": "",
                "border": [],
                "border_width": "1",
                "border_bold": "no",
                "bold": "no",
                "dim_color": "#000",
                "dim_gauge": "80",
            },
        },
        "gallery-style-image-gap": "20",
        "gallery-style-image-rounding": "0",
    },   
    "C": {        
        "gallery-style-text-font": "",
        "gallery-style-text-size": "14",
        "gallery-style-text-align": "left",
        "gallery-style-line-clamp": "2",
        "gallery-style-colors": {
            "basic": {
                "color": "#000",
                "background_color": "",
                "border_color": "#DDD",
                "border": ["left","right","bottom"],
                "border_width": "1",
                "border_bold": "no",
                "bold": "no",
                "dim_color": "transparent",
                "dim_gauge": "0",
            },
            "active": {
                "color": "#000",
                "background_color": "",
                "border_color": "#DDD",
                "border": ["left","right","bottom"],
                "border_width": "1",
                "border_bold": "no",
                "bold": "no",
                "dim_color": "#000",
                "dim_gauge": "20",
            },
        },
        "gallery-style-image-gap": "20",
        "gallery-style-image-rounding": "0",
    },
    "D": {       
        "gallery-style-text-font": "",
        "gallery-style-text-size": "14",
        "gallery-style-text-align": "center",
        "gallery-style-line-clamp": "6",
        "gallery-style-colors": {
            "basic": {
                "color": "#FFF",
                "background_color": "",
                "border_color": "#DDD",
                "border": [],
                "border_width": "1",
                "border_bold": "no",
                "bold": "no",
                "dim_color": "#000",
                "dim_gauge": "80",
            },
            "active": {
                "color": "transparent",
                "background_color": "",
                "border_color": "#DDD",
                "border": [],
                "border_width": "1",
                "border_bold": "no",
                "bold": "no",
                "dim_color": "transparent",
                "dim_gauge": "0",
            },
        },
        "gallery-style-image-gap": "20",
        "gallery-style-image-rounding": "0",
    }
}    


