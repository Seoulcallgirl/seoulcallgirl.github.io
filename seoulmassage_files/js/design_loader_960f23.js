const BLOCK_NAME = 'module-';
const RESP_BREAK_POINT = 1024;
const FLYING_BREAK_POINT = 40;
let WINDOW_WIDTH = window.innerWidth;

var today = new Date();
var todayYmdNumber = today.getFullYear() + ('0' + (today.getMonth() + 1)).slice(-2) + ('0' + today.getDate()).slice(-2);
var mainStage;

async function createMainStage() {
	const MainStage = (await importShim('/js/DesignEditors/Skins/mainStage.js?v=' + jcv)).default;

	const datas = {
		"layoutDatas": BLOCK_LAYOUTS,
		"blockDatas": BLOCK_CONTENTS,
		"headerData": HEADER_CONFIG,
		"footerData": FOOTER_CONFIG,
        // 플로팅 메뉴 / 하단 플로팅 블록은 같은 저장 슬롯(design_floating_menu)을 공유 — 슬롯의 module_options.floating_banner 가 배너 설정 (page.js _splitFloatingSlot 이 분리)
        "floatingMenuData": FLOATING_MENU_CONFIG,
	}

	mainStage = new MainStage(datas);
	mainStage.init();	
}

createMainStage();
