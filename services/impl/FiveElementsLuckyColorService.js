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

// 根据日柱天干判断五行喜用
function getDayWuXing(dayGanIndex) {
  // 甲乙木、丙丁火、戊己土、庚辛金、壬癸水
  const wuXingMap = {
    0: '木', // 甲
    1: '木', // 乙
    2: '火', // 丙
    3: '火', // 丁
    4: '土', // 戊
    5: '土', // 己
    6: '金', // 庚
    7: '金', // 辛
    8: '水', // 壬
    9: '水'  // 癸
  };
  return wuXingMap[dayGanIndex];
}

// 根据日柱天干获取幸运数字
function getLuckyNumbers(dayGanIndex) {
  const baseNum = (dayGanIndex + 1) * 3 % 10 + 1;
  return [
    baseNum,
    (baseNum + 3) % 10 || 10,
    (baseNum + 7) % 10 || 10,
    (baseNum + 9) % 10 || 10
  ];
}

// 主函数：获取今日幸运色信息
function getLuckyColorInfo(year, month, day) {
  const solar = Lunar.Solar.fromYmd(year, month, day);
  const lunar = solar.getLunar();
  
  // 获取日期信息
  const dateInfo = getDateInfo(year, month, day);
  
  // 获取日柱天干索引（用于判断五行）
  const dayGanIndex = lunar.getDayGanIndex();
  const dayWuXing = getDayWuXing(dayGanIndex);
  
  // 找到当前五行在循环中的位置
  const currentIdx = WUXING_CYCLE.indexOf(dayWuXing);
  
  // 大吉：日柱五行（3色）
  const greatWuXing = dayWuXing;
  const greatColors = [...(WUXING_COLORS[greatWuXing] || [])];
  
  // 次吉：相生五行（3色）
  const goodWuXing = WUXING_CYCLE[currentIdx + 1];
  const goodColors = [...(WUXING_COLORS[goodWuXing] || [])];
  
  // 幸运数字
  const luckyNumbers = getLuckyNumbers(dayGanIndex);
  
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
