/**
 * ICON_DATA는 버튼 위젯 내 아이콘 이미지 정보를 가지고 있는 배열 변수
 * > 아이콘의 개수가 변경 될 경우 svg 파일 추가 후 아래 { length: nn } 부분 수정
 */
const ICON_DATA = Array.from({ length: 72 }, (_, i) => {
    return {
        name: `icon${i + 1}`,
        value: `icon${i + 1}`,
        path: `/images/editor/button_icons/${i + 1}.svg`,
    };
});

const BUTTON_STYLE_DATA = [
    {
        value: "text",
        name: "텍스트만 표시",
        styles: [
            {
                name: "style1",
                value: "",
            },
            {
                name: "style2",
                value: "border-radius:1px;",
            },
            {
                name: "style3",
                value: "border-radius:6px;",
            },
            {
                name: "style4",
                value: "border-radius:12px;",
            },
            {
                name: "style5",
                value: "border-radius:10px / 50%;",
            },
            {
                name: "style6",
                value: "border-radius:20px / 50%;",
            },
            {
                name: "style7",
                value: "border-radius:30px / 50%;",
            },
            {
                name: "style8",
                value: "border-radius:2px 20px;",
            },
            {
                name: "style9",
                value: "border-radius:20px 2px;",
            },
            {
                name: "style10",
                value: "border-radius:2px 30px;",
            },
            {
                name: "style11",
                value: "border-radius:30px 2px;",
            },
            {
                name: "style12",
                value: "border-radius:40px 2px;",
            },
            {
                name: "style13",
                value: "border-radius:2px 40px;",
            },
        ],
    },
    {
        value: "text_icon",
        name: "텍스트 + 아이콘",
        styles: [
            {
                name: "style1",
                value: "grid-area:style1;background-color:#2b2d33;flex-direction:row-reverse;",
            },
            {
                name: "style2",
                value: "grid-area:style2;background-color:#2b2d33;",
            },
            {
                name: "style3",
                value: "grid-area:style3;background-color:#2b2d33;border-radius:6px;flex-direction:row-reverse;",
            },
            {
                name: "style4",
                value: "grid-area:style4;background-color:#2b2d33;border-radius:6px;",
            },
            {
                name: "style5",
                value: "grid-area:style5;background-color:#2b2d33;border-radius:30px;flex-direction:row-reverse;",
            },
            {
                name: "style6",
                value: "grid-area:style6;background-color:#2b2d33;border-radius:30px;",
            },
            {
                name: "style7",
                value: "grid-area:style7;border-color:transparent;flex-direction:column;",
            },
        ],
    },
    // {
    //     'value': 'icon',
    //     'name': '아이콘만 표시',
    //     'styles': [],
    // },
];
