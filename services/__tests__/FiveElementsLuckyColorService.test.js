const FiveElementsLuckyColorService = require('../impl/FiveElementsLuckyColorService');

describe('FiveElementsLuckyColorService', () => {
  describe('getLuckyColorInfo', () => {
    it('应该返回完整的幸运色信息', () => {
      const result = FiveElementsLuckyColorService.getLuckyColorInfo(2026, 4, 21);
      
      expect(result).toHaveProperty('date');
      expect(result).toHaveProperty('lunarDate');
      expect(result).toHaveProperty('ganzhi');
      expect(result).toHaveProperty('greatColors');
      expect(result).toHaveProperty('goodColors');
    });

    it('应该返回正确的阳历日期', () => {
      const result = FiveElementsLuckyColorService.getLuckyColorInfo(2026, 4, 21);
      
      expect(result.date).toBe('2026/4/21');
    });

    it('应该返回正确的阴历日期', () => {
      const result = FiveElementsLuckyColorService.getLuckyColorInfo(2026, 4, 20);
      
      expect(result.lunarDate).toBe('二〇二六年三月初四');
    });

    it('应该返回干支信息', () => {
      const result = FiveElementsLuckyColorService.getLuckyColorInfo(2026, 4, 20);
      
      expect(result.ganzhi).toContain('丙午年');
      expect(result.ganzhi).toContain('壬辰月');
      expect(result.ganzhi).toContain('甲子日');
    });

    it('2026年4月20日应该有正确的五行属性', () => {
      const result = FiveElementsLuckyColorService.getLuckyColorInfo(2026, 4, 20);
      
      // 日柱为甲子
      expect(result.ganzhi).toContain('甲子日');
      // 五行属性存在
      expect(result.fiveElements).toBeDefined();
    });

    it('应该返回大吉颜色（3个，来自日柱五行）', () => {
      const result = FiveElementsLuckyColorService.getLuckyColorInfo(2026, 4, 21);
      
      expect(result.greatColors).toHaveLength(3);
      expect(result.greatColors[0]).toHaveProperty('name');
      expect(result.greatColors[0]).toHaveProperty('hex');
      expect(result.greatColors[0]).toHaveProperty('reason');
    });

    it('应该返回次吉颜色（3个，来自相生五行）', () => {
      const result = FiveElementsLuckyColorService.getLuckyColorInfo(2026, 4, 21);
      
      expect(result.goodColors).toHaveLength(3);
      expect(result.goodColors[0]).toHaveProperty('name');
      expect(result.goodColors[0]).toHaveProperty('hex');
      expect(result.goodColors[0]).toHaveProperty('reason');
    });

    it('应该返回幸运数字', () => {
      const result = FiveElementsLuckyColorService.getLuckyColorInfo(2026, 4, 21);
      
      expect(result.luckyNumbers).toBeDefined();
      expect(Array.isArray(result.luckyNumbers)).toBe(true);
      expect(result.luckyNumbers.length).toBe(4);
    });

    it('不同日期应该有不同干支', () => {
      const result1 = FiveElementsLuckyColorService.getLuckyColorInfo(2026, 4, 20);
      const result2 = FiveElementsLuckyColorService.getLuckyColorInfo(2026, 4, 21);
      
      expect(result1.lunarDate).not.toBe(result2.lunarDate);
      expect(result1.ganzhi).not.toBe(result2.ganzhi);
    });
  });
});
