const { serviceLocator, CITY_COORDS } = require('../index');

describe('ServiceLocator', () => {
  describe('CITY_COORDS', () => {
    it('应该包含主要城市', () => {
      expect(CITY_COORDS['北京']).toBeDefined();
      expect(CITY_COORDS['上海']).toBeDefined();
      expect(CITY_COORDS['广州']).toBeDefined();
      expect(CITY_COORDS['深圳']).toBeDefined();
    });

    it('城市坐标应该是经纬度格式', () => {
      const beijing = CITY_COORDS['北京'];
      expect(beijing).toHaveLength(2);
      expect(beijing[0]).toBeCloseTo(116.41, 1); // 经度
      expect(beijing[1]).toBeCloseTo(39.92, 1);   // 纬度
    });
  });

  describe('getTodayLuckyColor', () => {
    it('应该返回幸运色信息', () => {
      const result = serviceLocator.getTodayLuckyColor(2026, 4, 21);
      
      expect(result).toBeDefined();
      expect(result.greatColors).toBeDefined();
      expect(result.goodColors).toBeDefined();
    });

    it('应该正确处理不同日期', () => {
      const result1 = serviceLocator.getTodayLuckyColor(2026, 4, 20);
      const result2 = serviceLocator.getTodayLuckyColor(2026, 4, 21);
      
      expect(result1.date).not.toBe(result2.date);
    });
  });

  describe('getClothingAdvice', () => {
    it('应该返回穿衣建议', () => {
      const weather = {
        temp: '24°~10°',
        tempMax: 24,
        tempMin: 10,
        condition: '晴',
        uvIndex: 5
      };
      
      const result = serviceLocator.getClothingAdvice(weather);
      
      expect(result).toBeDefined();
      expect(result.sensation).toBeDefined();
      expect(result.suggestion).toBeDefined();
      expect(result.layersDetail).toBeDefined();
    });
  });
});
