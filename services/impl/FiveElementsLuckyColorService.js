// 五行幸运色服务
const Lunar = require('../../utils/lunar');

// 五行对应颜色（每行3个有区分度的颜色）
const WUXING_COLORS = {
  '金': [
    { name: '白色', hex: '#FFFFFF', reason: '金主义，白色代表纯洁与正义，助你事业顺利' },
    { name: '淡金色', hex: '#FFE4B5', reason: '柔和的金属色，低调而优雅' },
    { name: '银灰色', hex: '#C0C0C0', reason: '沉稳的金属光泽，提升你的人际魅力' }
  ],
  '木': [
    { name: '青色', hex: '#00CED1', reason: '木之清雅，青色让人心旷神怡' },
    { name: '翠绿色', hex: '#2E8B57', reason: '沉稳的木色，助你思考与决策' },
    { name: '浅绿色', hex: '#98FB98', reason: '生机勃勃，焕发活力与希望' }
  ],
  '水': [
    { name: '黑色', hex: '#1C1C1C', reason: '水主智，黑色代表深邃与智慧，助你学业进步' },
    { name: '海蓝色', hex: '#1E90FF', reason: '海纳百川，蓝色让你心胸开阔' },
    { name: '紫色', hex: '#9370DB', reason: '水之神秘，紫色提升你的创造力' }
  ],
  '火': [
    { name: '红色', hex: '#FF4444', reason: '火主礼，红色代表热情与活力，助你社交顺利' },
    { name: '橙色', hex: '#FF8C00', reason: '温暖的火焰色，让人感到亲切友善' },
    { name: '紫红色', hex: '#C71585', reason: '热烈而不失优雅，提升你的气场' }
  ],
  '土': [
    { name: '土黄色', hex: '#DAA520', reason: '土主信，黄色代表稳重与诚信，助你获得信任' },
    { name: '褐色', hex: '#A0522D', reason: '沉稳的土色，助你积累财富' },
    { name: '棕色', hex: '#8B4513', reason: '大地的衍变，温暖而实在' }
  ]
};

// 五行相邻相生关系（用于大吉次吉分配）
const WUXING_CYCLE = ['木', '火', '土', '金', '水', '木'];

// 获取日期信息
function getDateInfo(year, month, day) {
  const solar = Lunar.Solar.fromYmd(year, month, day);
  const lunar = solar.getLunar();
  
  // 阴历字符串
  const lunarStr = `${lunar.getYearInChinese()}年${lunar.getMonthInChinese()}月${lunar.getDayInChinese()}`;
  
  // 八字（年柱、月柱、日柱）
  const bazi = lunar.getBaZi();
  const ganzhi = `${bazi[0]}年 ${bazi[1]}月 ${bazi[2]}日`;
  
  // 纳音五行（日柱）
  const naYin = lunar.getDayNaYin();
  const wuXing = naYin ? naYin.substring(0, 1) : '-';
  
  return {
    date: `${year}/${month}/${day}`,
    lunarDate: lunarStr,
    ganzhi: ganzhi,
    wuXing: wuXing
  };
}

// 根据日柱地支判断五行大环境
function getDayWuXing(dayZhiIndex) {
  // 地支顺序：子0、丑1、寅2、卯3、辰4、巳5、午6、未7、申8、酉9、戌10、亥11
  // 五行：子亥水、寅卯木、巳午火、申酉金、辰戌丑未土
  const wuXingMap = {
    0: '水',  // 子
    1: '土',  // 丑
    2: '木',  // 寅
    3: '木',  // 卯
    4: '土',  // 辰
    5: '火',  // 巳
    6: '火',  // 午
    7: '土',  // 未
    8: '金',  // 申
    9: '金',  // 酉
    10: '土', // 戌
    11: '水'  // 亥
  };
  return wuXingMap[dayZhiIndex];
}

// 根据日柱地支获取幸运数字（河图数字）
function getLuckyNumbers(dayZhiIndex) {
  // 河图固定数字
  const hetuNumbers = {
    '水': [1, 6],
    '火': [2, 7],
    '木': [3, 8],
    '金': [4, 9],
    '土': [5, 10]
  };
  const dayWuXing = getDayWuXing(dayZhiIndex);
  return hetuNumbers[dayWuXing] || [5, 10];
}

// 主函数：获取今日幸运色信息
function getLuckyColorInfo(year, month, day) {
  const solar = Lunar.Solar.fromYmd(year, month, day);
  const lunar = solar.getLunar();
  
  // 获取日期信息
  const dateInfo = getDateInfo(year, month, day);
  
  // 获取日柱地支索引（用于判断五行）
  const dayZhiIndex = lunar.getDayZhiIndex();
  const dayWuXing = getDayWuXing(dayZhiIndex);
  
  // 找到当前五行在循环中的位置
  const currentIdx = WUXING_CYCLE.indexOf(dayWuXing);
  
  // 大吉：相生五行（3色）- 生扶日柱五行
  const greatWuXing = WUXING_CYCLE[currentIdx + 1];
  const greatColors = [...(WUXING_COLORS[greatWuXing] || [])];

  // 次吉：日柱五行（3色）
  const goodWuXing = dayWuXing;
  const goodColors = [...(WUXING_COLORS[goodWuXing] || [])];
  
  // 幸运数字
  const luckyNumbers = getLuckyNumbers(dayZhiIndex);
  
  return {
    date: dateInfo.date,
    lunarDate: dateInfo.lunarDate,
    ganzhi: dateInfo.ganzhi,
    fiveElements: dayWuXing,
    greatColors: greatColors,
    goodColors: goodColors,
    luckyNumbers: luckyNumbers
  };
}

module.exports = { getLuckyColorInfo };
