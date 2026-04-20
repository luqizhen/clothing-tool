/**
 * 和风天气API服务实现
 * 文档: https://dev.qweather.com/docs/api/
 */
class QWeatherService {
  constructor() {
    this.BASE_URL = 'https://my5khwjw33.re.qweatherapi.com/v7';
    this.API_KEY = '193f16f490224be38a1608848e7a3583';
  }

  /**
   * 获取实时天气
   * @param {string} location - 经纬度坐标，格式：longitude,latitude (如 "116.41,39.92")
   */
  async getCurrentWeather(location) {
    const url = `${this.BASE_URL}/weather/now?location=${location}`;
    
    try {
      const data = await this.request(url);
      const now = data.now;
      
      return {
        temp: parseInt(now.temp, 10),
        feelsLike: parseInt(now.feelsLike, 10),
        condition: now.text,
        conditionCode: now.icon,
        humidity: parseInt(now.humidity, 10),
        windSpeed: now.windSpeed + 'km/h',
        windDirection: now.windDir,
        windScale: now.windScale,
        uvIndex: 0,  // 实时天气不包含UV指数
        pressure: now.pressure,
        visibility: now.vis,
        updateTime: data.updateTime
      };
    } catch (error) {
      console.error('获取实时天气失败:', error);
      throw new Error('获取天气数据失败');
    }
  }

  /**
   * 获取天气预报
   * @param {string} location - 经纬度坐标
   * @param {number} days - 预报天数 (3/7/10/15/30天)
   */
  async getForecast(location, days = 7) {
    // 和风天气支持的预报天数：3d, 7d, 10d, 15d, 30d
    const validDays = [3, 7, 10, 15, 30];
    if (!validDays.includes(days)) {
      days = 7; // 默认7天
    }
    const url = `${this.BASE_URL}/weather/${days}d?location=${location}`;
    
    try {
      const data = await this.request(url);
      const dailyList = data.daily;
      
      return dailyList.map(day => ({
        date: day.fxDate,
        tempMax: parseInt(day.tempMax, 10),
        tempMin: parseInt(day.tempMin, 10),
        conditionDay: day.textDay,
        conditionNight: day.textNight,
        conditionCodeDay: day.iconDay,
        conditionCodeNight: day.iconNight,
        windDirectionDay: day.windDirDay,
        windScaleDay: day.windScaleDay,
        humidity: parseInt(day.humidity, 10),
        uvIndex: parseInt(day.uvIndex, 10),
        precip: parseFloat(day.precip),
        sunrise: day.sunrise,
        sunset: day.sunset,
        moonrise: day.moonrise,
        moonset: day.moonset,
        moonPhase: day.moonPhase
      }));
    } catch (error) {
      console.error('获取天气预报失败:', error);
      throw new Error('获取天气预报失败');
    }
  }

  /**
   * 获取空气质量
   * @param {string} location - 经纬度坐标
   */
  async getAirQuality(location) {
    const url = `${this.BASE_URL}/air-now?location=${location}`;
    
    try {
      const data = await this.request(url);
      const now = data.now;
      
      return {
        aqi: parseInt(now.aqi, 10),
        category: now.category,
        pm2_5: parseInt(now.pm2p5, 10),
        pm10: parseInt(now.pm10, 10),
        so2: parseInt(now.so2, 10),
        no2: parseInt(now.no2, 10),
        co: parseFloat(now.co),
        o3: parseInt(now.o3, 10)
      };
    } catch (error) {
      console.error('获取空气质量失败:', error);
      return null;
    }
  }

  /**
   * 发送API请求
   */
  request(url) {
    return new Promise((resolve, reject) => {
      wx.request({
        url,
        method: 'GET',
        header: {
          'X-QW-Api-Key': this.API_KEY
        },
        success: (res) => {
          if (res.statusCode === 200 && res.data.code === '200') {
            resolve(res.data);
          } else {
            reject(new Error(res.data.msg || `API请求失败: ${res.data.code}`));
          }
        },
        fail: (err) => reject(new Error('网络请求失败: ' + err.errMsg))
      });
    });
  }
}

module.exports = QWeatherService;
