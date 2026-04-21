const BasicClothingService = require('../impl/BasicClothingService');

describe('BasicClothingService', () => {
  let service;

  beforeEach(() => {
    service = new BasicClothingService();
  });

  describe('getCurrentAdvice', () => {
    it('应该正确处理带温度区间的天气数据', () => {
      const weather = {
        temp: '24°~10°',
        tempMax: 24,
        tempMin: 10,
        condition: '晴',
        uvIndex: 5
      };
      
      const result = service.getCurrentAdvice(weather);
      
      expect(result.tempMax).toBe(24);
      expect(result.tempMin).toBe(10);
      expect(result.tempRange).toBe(14);
      // 平均温度 (24+10)/2 = 17，凉舒适
      expect(result.sensation).toBe('凉舒适');
    });

    it('应该正确处理不带温度区间的天气数据', () => {
      const weather = {
        temp: 20,
        condition: '多云',
        uvIndex: 3
      };
      
      const result = service.getCurrentAdvice(weather);
      
      expect(result.tempMax).toBe(20);
      expect(result.tempMin).toBe(20);
      expect(result.sensation).toBe('舒适');
    });

    it('炎热天气应该返回正确的体感', () => {
      const weather = { temp: '32°~28°', tempMax: 32, tempMin: 28, condition: '晴', uvIndex: 8 };
      const result = service.getCurrentAdvice(weather);
      
      expect(result.sensation).toBe('炎热');
      expect(result.level).toBe(1);
    });

    it('寒冷天气应该返回正确的体感', () => {
      const weather = { temp: '-5°~2°', tempMax: 2, tempMin: -5, condition: '雪', uvIndex: 2 };
      const result = service.getCurrentAdvice(weather);
      
      expect(result.sensation).toBe('寒冷');
      expect(result.level).toBe(8);
    });
  });

  describe('getLayerCount', () => {
    it('温差大于15度应该返回3层', () => {
      expect(service.getLayerCount(16, 10)).toBe(3);
      expect(service.getLayerCount(20, 5)).toBe(3);
    });

    it('温差8-15度应该返回2层', () => {
      expect(service.getLayerCount(10, 15)).toBe(2);
      expect(service.getLayerCount(8, 20)).toBe(2);
    });

    it('温差5-8度应该返回1层', () => {
      expect(service.getLayerCount(6, 22)).toBe(1);
      expect(service.getLayerCount(5, 25)).toBe(1);
    });
  });

  describe('getLayersDetail', () => {
    it('温暖天气应该返回单层穿搭', () => {
      const details = service.getLayersDetail(0, 28, 25, '晴');
      expect(details.length).toBe(0);
    });

    it('温和天气应该返回三层穿搭', () => {
      const details = service.getLayersDetail(3, 15, -2, '多云');
      expect(details.length).toBe(3);
      expect(details[0].name).toBe('内层');
      expect(details[1].name).toBe('中层');
      expect(details[2].name).toBe('外层');
    });
  });

  describe('getAccessories', () => {
    it('低温应该推荐围巾和手套', () => {
      const weather = { temp: 3, tempMin: 3, uvIndex: 3, condition: '晴' };
      const accessories = service.getAccessories(weather, 3);
      const names = accessories.map(a => a.name);
      
      expect(names).toContain('围巾');
      expect(names).toContain('手套');
    });

    it('晴天高紫外线应该推荐遮阳帽', () => {
      const weather = { temp: 25, tempMin: 20, uvIndex: 7, condition: '晴' };
      const accessories = service.getAccessories(weather, 20);
      const names = accessories.map(a => a.name);
      
      expect(names).toContain('遮阳帽/墨镜');
    });

    it('雨天应该推荐雨伞', () => {
      const weather = { temp: 20, tempMin: 15, uvIndex: 3, condition: '小雨' };
      const accessories = service.getAccessories(weather, 15);
      const names = accessories.map(a => a.name);
      
      expect(names).toContain('雨伞/雨衣');
    });
  });

  describe('getTips', () => {
    it('高温天气应该提示防暑', () => {
      const tips = service.getTips({ temp: 32 }, 1, 5);
      expect(tips.some(t => t.includes('防暑'))).toBe(true);
    });

    it('低温天气应该提示保暖', () => {
      const tips = service.getTips({ temp: -5 }, 8, 8);
      expect(tips.some(t => t.includes('保暖'))).toBe(true);
    });

    it('大温差应该提示洋葱式穿衣', () => {
      const tips = service.getTips({ temp: 20 }, 4, 15);
      expect(tips.some(t => t.includes('温差'))).toBe(true);
    });
  });

  describe('getDressingLevel', () => {
    it.each([
      [30, 1],  // 炎热
      [26, 2],  // 热舒适
      [22, 3],  // 舒适
      [17, 4],  // 凉舒适
      [12, 5],  // 温凉
      [7, 6],   // 凉
      [3, 7],   // 冷
      [-5, 8]   // 寒冷
    ])('温度%d°C应该返回等级%d', (temp, expectedLevel) => {
      expect(service.getDressingLevel(temp)).toBe(expectedLevel);
    });
  });

  describe('tempPreference 参数', () => {
    it('怕热偏好（负值）应该让穿衣建议变薄', () => {
      const weather = { temp: '25°~15°', condition: '晴' };
      
      const normalAdvice = service.getCurrentAdvice(weather, 0);
      const hotPreferenceAdvice = service.getCurrentAdvice(weather, -1);  // 怕热
      const veryHotPreferenceAdvice = service.getCurrentAdvice(weather, -2);

      // 怕热用户认为当前建议太厚，系统会降低体感温度，建议更薄
      // level 越小表示穿衣越薄（level 1=最薄，level 8=最厚）
      expect(hotPreferenceAdvice.level).toBeLessThanOrEqual(normalAdvice.level);
      expect(veryHotPreferenceAdvice.level).toBeLessThanOrEqual(hotPreferenceAdvice.level);
    });

    it('怕冷偏好（正值）应该让穿衣建议变厚', () => {
      const weather = { temp: '25°~15°', condition: '晴' };
      
      const normalAdvice = service.getCurrentAdvice(weather, 0);
      const coldPreferenceAdvice = service.getCurrentAdvice(weather, 1);  // 怕冷
      const veryColdPreferenceAdvice = service.getCurrentAdvice(weather, 2);

      // 怕冷用户认为当前建议太薄，系统会提高体感温度，建议更厚
      // level 越大表示穿衣越厚
      expect(coldPreferenceAdvice.level).toBeGreaterThanOrEqual(normalAdvice.level);
      expect(veryColdPreferenceAdvice.level).toBeGreaterThanOrEqual(coldPreferenceAdvice.level);
    });

    it('默认偏好（0）应该不影响穿衣建议', () => {
      const weather = { temp: '25°~15°', condition: '晴' };
      
      const withDefault = service.getCurrentAdvice(weather);
      const withZero = service.getCurrentAdvice(weather, 0);

      expect(withDefault.level).toBe(withZero.level);
      expect(withDefault.sensation).toBe(withZero.sensation);
    });
  });
});
