/**
 * 穿衣建议服务 - 基于洋葱式/三明治穿衣法
 */
class BasicClothingService {

  getCurrentAdvice(weather, tempPreference = 0) {
    // 获取温度（支持区间格式如 "24°~10°"）
    let tempMax, tempMin;
    if (typeof weather.temp === 'string' && weather.temp.includes('~')) {
      const parts = weather.temp.replace('°', '').split('~');
      tempMax = parseInt(parts[0], 10);
      tempMin = parseInt(parts[1], 10);
    } else {
      tempMax = weather.tempMax || weather.temp;
      tempMin = weather.tempMin || weather.temp;
    }
    
    // 应用温度偏好调整
    // tempPreference 负值（怕热）→ 降低体感温度 → 建议更薄
    // tempPreference 正值（怕冷）→ 提高体感温度 → 建议更厚
    const adjustedAvg = (tempMax + tempMin) / 2 - tempPreference * 2;
    const adjustedMax = tempMax - tempPreference * 1.5;
    const adjustedMin = tempMin - tempPreference * 1.5;
    
    const condition = weather.condition;
    const tempRange = adjustedMax - adjustedMin; // 温差
    const level = this.getDressingLevel(adjustedAvg);
    
    // 计算穿衣层数（温差越大，层数越多）
    const layers = this.getLayerCount(tempRange, adjustedMax);
    
    return {
      level,
      sensation: this.getSensation(adjustedAvg),
      suggestion: this.getSuggestion(level, adjustedMax, adjustedMin, condition),
      tempMax,
      tempMin,
      tempRange,
      layers,
      layersDetail: this.getLayersDetail(layers, adjustedMax, adjustedMin, condition),
      topWear: this.getTopWearByLayers(adjustedMax, adjustedMin),
      bottomWear: this.getBottomWear(level, adjustedMin, condition),
      shoes: this.getShoes(level, adjustedMin, condition),
      accessories: this.getAccessories(weather, adjustedMin),
      tips: this.getTips(weather, level, tempRange)
    };
  }

  // 获取穿衣等级（基于平均温度）
  getDressingLevel(temp) {
    if (typeof temp === 'string') temp = parseInt(temp, 10);
    if (temp > 28) return 1;  // 炎热
    if (temp >= 24) return 2; // 热舒适
    if (temp >= 20) return 3; // 舒适
    if (temp >= 15) return 4; // 凉舒适
    if (temp >= 10) return 5; // 温凉
    if (temp >= 5) return 6;   // 凉
    if (temp >= 0) return 7;  // 冷
    return 8;                  // 寒冷
  }

  // 计算需要几层
  getLayerCount(tempRange, tempMax) {
    if (tempRange >= 15 || tempMax < 10) return 3; // 温差大或寒冷：三层
    if (tempRange >= 8 || tempMax < 18) return 2;   // 温差较大：两层
    if (tempRange >= 5 || tempMax < 25) return 1;   // 温差一般：一层
    return 0;                                        // 无需分层
  }

  // 获取体感描述
  getSensation(avgTemp) {
    if (avgTemp > 28) return '炎热';
    if (avgTemp >= 24) return '热舒适';
    if (avgTemp >= 20) return '舒适';
    if (avgTemp >= 15) return '凉舒适';
    if (avgTemp >= 10) return '温凉';
    if (avgTemp >= 5) return '凉';
    if (avgTemp >= 0) return '冷';
    return '寒冷';
  }

  // 获取综合建议
  getSuggestion(level, tempMax, tempMin, condition) {
    const range = tempMax - tempMin;
    let base;
    
    if (level === 1) {
      base = '天气炎热，建议穿着轻薄透气的夏季服装';
    } else if (level === 2) {
      base = '温度适宜，穿着轻便的夏装即可';
    } else if (level === 3) {
      base = range >= 10 ? '温差较大，早晚凉快，建议采用洋葱式穿衣法' : '体感舒适，适合穿着轻薄的春秋装';
    } else if (level === 4) {
      base = range >= 8 ? '早晚温差较大，建议采用洋葱式/三明治穿衣法' : '天气转凉，建议搭配薄外套或开衫';
    } else if (level === 5) {
      base = range >= 8 ? '温差较大，建议多层穿搭，方便随时增减衣物' : '天气转凉，建议穿着稍厚的秋装';
    } else if (level === 6) {
      base = range >= 10 ? '早晚温差大，建议三层穿搭：内层排汗+中层保暖+外层防风' : '天气较凉，建议穿着毛衣、风衣等保暖衣物';
    } else if (level === 7) {
      base = '天气寒冷，建议三层穿搭：保暖内衣+毛衣/厚外套+羽绒服';
    } else {
      base = '天气严寒，建议采用三层穿搭，外出注意头部和手部保暖';
    }
    
    if (condition && condition.includes('雨')) base += '，外出请携带雨具';
    else if (condition && condition.includes('雪')) base += '，注意防滑防寒';
    return base;
  }

  // 获取各层穿搭详情
  getLayersDetail(layers, tempMax, tempMin, condition) {
    const details = [];
    
    if (layers >= 1) {
      // 内层：贴身排汗
      if (tempMax >= 25) {
        details.push({ name: '内层', desc: '吸汗透气的短袖/背心', icon: '👕' });
      } else if (tempMax >= 15) {
        details.push({ name: '内层', desc: '吸汗透气的长袖T恤', icon: '👔' });
      } else {
        details.push({ name: '内层', desc: '保暖排汗内衣', icon: '🧥' });
      }
    }
    
    if (layers >= 2) {
      // 中层：保暖
      if (tempMin >= 15) {
        details.push({ name: '中层', desc: '轻薄针织衫/卫衣', icon: '🧶' });
      } else if (tempMin >= 5) {
        details.push({ name: '中层', desc: '毛衣/抓绒衫', icon: '🧥' });
      } else {
        details.push({ name: '中层', desc: '加绒卫衣/轻薄羽绒服', icon: '🦺' });
      }
    }
    
    if (layers >= 3) {
      // 外层：防风
      if (tempMin >= 10) {
        details.push({ name: '外层', desc: '防风外套/夹克', icon: '🧥' });
      } else if (tempMin >= 0) {
        details.push({ name: '外层', desc: '风衣/轻薄羽绒服', icon: '🧥' });
      } else {
        details.push({ name: '外层', desc: '厚羽绒服/棉服', icon: '🧣' });
      }
    }
    
    return details;
  }

  // 根据温度获取上衣建议
  getTopWearByLayers(tempMax, tempMin) {
    const avgTemp = (tempMax + tempMin) / 2;
    const layers = this.getLayerCount(tempMax - tempMin, tempMax);
    
    if (layers === 0) return '短袖 + 短裤';
    
    // 内层描述
    let inner;
    if (tempMax >= 25) inner = '短袖/背心';
    else if (tempMax >= 15) inner = '吸汗T恤';
    else inner = '保暖内衣';
    
    // 中层描述
    let middle;
    if (layers === 1) {
      if (tempMax >= 25) return '轻薄长袖/短袖';
      return '长袖T恤/薄外套';
    } else if (layers >= 2) {
      if (tempMin >= 15) middle = '薄针织衫';
      else if (tempMin >= 5) middle = '毛衣/卫衣';
      else middle = '加绒卫衣/轻薄羽绒服';
    }
    
    // 外层描述
    let outer;
    if (layers >= 3) {
      if (tempMin >= 10) outer = '防风外套';
      else if (tempMin >= 0) outer = '风衣/轻薄羽绒服';
      else outer = '厚羽绒服';
    }
    
    if (layers === 2) return inner + ' + ' + middle;
    if (layers === 3) return inner + ' + ' + middle + ' + ' + outer;
  }

  // 下装建议
  getBottomWear(level, tempMin, condition) {
    if (level <= 1) return '短裤/薄长裤';
    if (level === 2) return '薄长裤/长裙';
    if (tempMin < 10) return '加绒长裤/保暖裤';
    if (tempMin < 18) return '长裤/牛仔裤';
    return '长裤/薄裙';
  }

  // 鞋子建议
  getShoes(level, tempMin, condition) {
    if (condition && (condition.includes('雨') || condition.includes('雪'))) return '防水鞋/雨靴';
    if (level === 1) return '凉鞋/透气运动鞋';
    if (level === 2) return '透气运动鞋/帆布鞋';
    if (tempMin < 5) return '保暖靴/棉鞋';
    if (tempMin < 15) return '运动鞋/休闲皮鞋';
    return '运动鞋/帆布鞋';
  }

  // 配饰建议
  getAccessories(weather, tempMin) {
    const accessories = [];
    if (tempMin < 10) accessories.push({ name: '围巾', icon: '🧣' });
    if (tempMin < 5) accessories.push({ name: '手套', icon: '🧤' });
    if (tempMin < 0) accessories.push({ name: '帽子/耳罩', icon: '🧢' });
    if (weather.uvIndex >= 5) accessories.push({ name: '遮阳帽/墨镜', icon: '🕶️' });
    if (weather.condition && weather.condition.includes('雨')) accessories.push({ name: '雨伞/雨衣', icon: '☂️' });
    return accessories.length > 0 ? accessories : [];
  }

  // 小贴士
  getTips(weather, level, tempRange) {
    const tips = [];
    
    if (level === 1) tips.push('注意防暑，多补充水分，避免长时间户外活动');
    if (level >= 7) tips.push('注意头部和脚部保暖，预防感冒');
    if (tempRange >= 10) tips.push('温差较大，建议随身携带外套，方便随时增减');
    if (weather.condition && weather.condition.includes('雨')) tips.push('路面湿滑，出行注意安全');
    if (weather.uvIndex >= 6) tips.push('紫外线较强，外出建议涂抹防晒霜');
    if (tempRange >= 15) tips.push('早晚温差超过15度，洋葱式穿衣法最实用');
    
    return tips.length > 0 ? tips : ['今日天气宜人，适合外出活动'];
  }
}

module.exports = BasicClothingService;
