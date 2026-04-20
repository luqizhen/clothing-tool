// 五行幸运色服务
const Lunar = require('../../utils/lunar');

// 五行对应颜色（每行5个颜色）
const WUXING_COLORS = {
  '金': [
    { name: '白色', hex: '#FFFFFF', reason: '金主义，白色代表纯洁与正义，助你事业顺利' },
    { name: '银色', hex: '#C0C0C0', reason: '金属光泽，银色象征财富与尊贵' },
    { name: '金色', hex: '#FFD700', reason: '金之本色，金色寓意成功与收获' },
    { name: '奶白色', hex: '#FFFDD0', reason: '柔和的金色调，给人温和亲切感' },
    { name: '香槟金', hex: '#F7E7CE', reason: '优雅的金属色，提升你的人际魅力' }
  ],
  '木': [
    { name: '绿色', hex: '#00FF00', reason: '木主仁，绿色代表生机与活力，助你健康平安' },
    { name: '翠绿色', hex: '#00FC00', reason: '生机勃勃的绿色，带来无限可能' },
    { name: '青色', hex: '#00FFFF', reason: '木之清雅，青色让人心旷神怡' },
    { name: '墨绿色', hex: '#00B050', reason: '沉稳的木色，助你思考与决策' },
    { name: '浅绿色', hex: '#90EE90', reason: '清新的绿色，提升你的创造力' }
  ],
  '水': [
    { name: '黑色', hex: '#000000', reason: '水主智，黑色代表深邃与智慧，助你学业进步' },
    { name: '深蓝色', hex: '#000080', reason: '如深海般深邃，助你洞察事物本质' },
    { name: '蓝色', hex: '#0000FF', reason: '水的本色，蓝色象征冷静与理性' },
    { name: '海蓝色', hex: '#007FFF', reason: '海纳百川，蓝色让你心胸开阔' },
    { name: '黑蓝色', hex: '#191970', reason: '神秘而稳重，适合思考与冥想' }
  ],
  '火': [
    { name: '红色', hex: '#FF0000', reason: '火主礼，红色代表热情与活力，助你社交顺利' },
    { name: '赤红色', hex: '#FF4500', reason: '如火般热烈，助你燃起激情与动力' },
    { name: '粉红色', hex: '#FF69B4', reason: '柔和的热度，增加你的人缘魅力' },
    { name: '橙色', hex: '#FFA500', reason: '温暖的火焰色，让人感到亲切友善' },
    { name: '紫红色', hex: '#C71585', reason: '热烈而不失优雅，提升你的气场' }
  ],
  '土': [
    { name: '黄色', hex: '#FFFF00', reason: '土主信，黄色代表稳重与诚信，助你获得信任' },
    { name: '土黄色', hex: '#DAA520', reason: '大地的颜色，踏实可靠，值得信赖' },
    { name: '褐色', hex: '#A0522D', reason: '沉稳的土色，助你积累财富' },
    { name: '棕色', hex: '#8B4513', reason: '温暖而实在，让人感到安心' },
    { name: '米色', hex: '#F5F5DC', reason: '柔和的土色调，平易近人' }
  ]
};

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
  
  // 根据五行获取颜色
  const colors = WUXING_COLORS[dayWuXing] || WUXING_COLORS['金'];
  
  // 大吉（前2个）、次吉（后3个）
  const greatColors = colors.slice(0, 2);
  const goodColors = colors.slice(2, 5);
  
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