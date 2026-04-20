/**
 * 基础穿衣建议服务实现
 */
class BasicClothingService {
  
  getCurrentAdvice(weather) {
    const temp = weather.temp;
    const condition = weather.condition;
    const level = this.getDressingIndex(temp);
    
    return {
      level,
      sensation: this.getSensation(level),
      suggestion: this.getSuggestion(level, condition),
      topWear: this.getTopWear(level),
      bottomWear: this.getBottomWear(level),
      shoes: this.getShoes(level, condition),
      accessories: this.getAccessories(weather),
      tips: this.getTips(weather, level)
    };
  }

  getForecastAdvice(forecasts) {
    return forecasts.map(forecast => {
      const temp = (forecast.tempMax + forecast.tempMin) / 2;
      const level = this.getDressingIndex(temp);
      return {
        level,
        sensation: this.getSensation(level),
        suggestion: this.getSuggestion(level, forecast.conditionDay),
        topWear: this.getTopWear(level),
        bottomWear: this.getBottomWear(level),
        shoes: this.getShoes(level, forecast.conditionDay),
        accessories: [],
        tips: []
      };
    });
  }

  getDressingIndex(temp) {
    if (temp > 28) return 1;
    if (temp >= 24) return 2;
    if (temp >= 21) return 3;
    if (temp >= 18) return 4;
    if (temp >= 15) return 5;
    if (temp >= 11) return 6;
    if (temp >= 6) return 7;
    return 8;
  }

  getSensation(level) {
    const sensations = { 1: '炎热', 2: '热舒适', 3: '舒适', 4: '凉舒适', 5: '温凉', 6: '凉', 7: '冷', 8: '寒冷' };
    return sensations[level] || '未知';
  }

  getSuggestion(level, condition) {
    const suggestions = {
      1: '天气炎热，建议穿着轻薄透气的夏季服装',
      2: '温度适宜，穿着轻便的夏装即可',
      3: '体感舒适，适合穿着轻薄的春秋装',
      4: '早晚温差较大，建议搭配薄外套或开衫',
      5: '天气转凉，建议穿着稍厚的秋装',
      6: '天气较凉，建议穿着毛衣、风衣等保暖衣物',
      7: '天气寒冷，建议穿着棉衣、羽绒服等冬季保暖服装',
      8: '天气严寒，建议穿着厚重的冬装'
    };
    let base = suggestions[level] || '建议根据温度适当调整穿着';
    if (condition && condition.includes('雨')) base += '，外出请携带雨具';
    else if (condition && condition.includes('雪')) base += '，注意防滑防寒';
    return base;
  }

  getTopWear(level) {
    const tops = {
      1: '短袖、短裙、短裤', 2: '薄长裙、薄T恤', 3: '单层短套装、T恤衫',
      4: '套装、夹衣、风衣', 5: '风衣、大衣、毛衣', 6: '毛衣、风衣、西服套装',
      7: '棉衣、冬大衣、皮夹克', 8: '棉衣、羽绒服全套武装'
    };
    return tops[level] || '适时增减衣物';
  }

  getBottomWear(level) {
    if (level <= 1) return '短裤、短裙';
    if (level <= 4) return '长裤、薄裙';
    return '加绒长裤、厚裤';
  }

  getShoes(level, condition) {
    if (condition && condition.includes('雨')) return '防水鞋、雨靴';
    if (level <= 2) return '凉鞋、拖鞋、透气运动鞋';
    if (level <= 5) return '运动鞋、休闲鞋';
    return '棉鞋、保暖靴';
  }

  getAccessories(weather) {
    const accessories = [];
    if (weather.temp < 15) accessories.push('围巾');
    if (weather.temp < 10) accessories.push('手套');
    if (weather.condition && weather.condition.includes('雨')) accessories.push('雨伞');
    if (weather.uvIndex >= 6) accessories.push('遮阳帽');
    return accessories.length > 0 ? accessories : ['无需特殊配件'];
  }

  getTips(weather, level) {
    const tips = [];
    if (level === 1) tips.push('注意防暑，多补充水分');
    if (level >= 7) tips.push('注意保暖，预防感冒');
    if (weather.condition && weather.condition.includes('雨')) tips.push('路面湿滑，出行注意安全');
    if (weather.uvIndex >= 6) tips.push('紫外线较强，建议涂抹防晒霜');
    return tips.length > 0 ? tips : ['今日天气宜人，适合外出'];
  }
}

module.exports = BasicClothingService;
