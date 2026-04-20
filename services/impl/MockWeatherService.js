/**
 * Mock天气服务实现 - 用于开发测试
 */
class MockWeatherService {
  
  async getCurrentWeather(location, dateStr) {
    await this.delay(500);
    // 根据日期调整温度（简单模拟季节变化）
    const date = dateStr ? new Date(dateStr) : new Date();
    const month = date.getMonth();
    const baseTemp = this.getTempByCity(location);
    const seasonAdjust = this.getSeasonAdjust(month);
    const temp = baseTemp + seasonAdjust;
    
    return {
      temp,
      feelsLike: temp - 2,
      condition: this.getConditionByTemp(temp),
      conditionCode: '100',
      humidity: Math.floor(Math.random() * 30) + 40,
      windSpeed: Math.floor(Math.random() * 20) + 5 + 'km/h',
      windDirection: this.getRandomWindDirection(),
      uvIndex: Math.floor(Math.random() * 5) + 1,
      updateTime: date.toLocaleString('zh-CN')
    };
  }

  async getForecast(location, days, startDateStr) {
    days = days || 3;
    await this.delay(300);
    const startDate = startDateStr ? new Date(startDateStr) : new Date();
    const baseTemp = this.getTempByCity(location);
    const month = startDate.getMonth();
    const seasonAdjust = this.getSeasonAdjust(month);
    const adjustedBaseTemp = baseTemp + seasonAdjust;
    
    const forecasts = [];
    
    for (let i = 0; i < days; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const tempMax = adjustedBaseTemp + Math.floor(Math.random() * 5) - 2;
      const tempMin = tempMax - Math.floor(Math.random() * 8) - 3;
      
      forecasts.push({
        date: date.toISOString().split('T')[0],
        tempMax,
        tempMin,
        conditionDay: this.getRandomCondition(),
        conditionNight: this.getRandomCondition(),
        conditionCodeDay: '100',
        windDirection: this.getRandomWindDirection(),
        windSpeed: Math.floor(Math.random() * 15) + 5 + 'km/h',
        humidity: Math.floor(Math.random() * 30) + 40,
        uvIndex: Math.floor(Math.random() * 5) + 1,
        precip: Math.floor(Math.random() * 100)
      });
    }
    return forecasts;
  }

  // 根据月份调整温度（模拟季节变化）
  getSeasonAdjust(month) {
    // 简单模拟：冬冷夏暖
    const avgTemp = [0, 2, 5, 10, 15, 18, 20, 20, 15, 10, 5, 0]; // 月份平均温度偏移
    return avgTemp[month];
  }

  // 根据城市获取温度
  getTempByCity(city) {
    const tempMap = {
      '北京': 18, '上海': 22, '广州': 28, '深圳': 27,
      '杭州': 20, '成都': 16, '武汉': 19, '西安': 15,
      '南京': 19, '重庆': 24, '天津': 17, '苏州': 21,
      '厦门': 26, '长沙': 20, '郑州': 16, '济南': 15,
      '青岛': 18, '大连': 14, '哈尔滨': 8, '长春': 6,
      '沈阳': 12, '石家庄': 15, '太原': 13, '呼和浩特': 10,
      '南宁': 25, '贵阳': 18, '昆明': 20, '拉萨': 12,
      '兰州': 14, '西宁': 10, '银川': 13, '乌鲁木齐': 5,
      '海口': 28, '三亚': 29, '东莞': 27, '佛山': 26,
      '无锡': 21, '宁波': 22, '温州': 23, '福州': 24,
      '泉州': 25, '南昌': 20, '合肥': 19, '保定': 16
    };
    return tempMap[city] || Math.floor(Math.random() * 20) + 10;
  }

  getConditionByTemp(temp) {
    if (temp > 28) return '晴';
    if (temp > 20) return '多云';
    if (temp > 10) return '阴';
    return '晴';
  }

  getRandomCondition() {
    const conditions = ['晴', '多云', '阴', '晴转多云', '多云转晴'];
    return conditions[Math.floor(Math.random() * conditions.length)];
  }

  getRandomWindDirection() {
    const directions = ['北风', '东北风', '东风', '东南风', '南风', '西南风', '西风', '西北风'];
    return directions[Math.floor(Math.random() * directions.length)];
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = MockWeatherService;