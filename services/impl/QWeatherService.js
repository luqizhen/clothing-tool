/**
 * 和风天气API服务实现
 */
class QWeatherService {
  constructor() {
    this.BASE_URL = 'https://devapi.qweather.com/v7';
    this.API_KEY = 'YOUR_API_KEY_HERE';  // TODO: 请替换为你的API Key
  }
  
  async getCurrentWeather(location) {
    const url = this.BASE_URL + '/weather/now?location=' + encodeURIComponent(location) + '&key=' + this.API_KEY;
    
    try {
      const response = await this.request(url);
      const data = response.now;
      
      return {
        temp: parseInt(data.temp, 10),
        feelsLike: parseInt(data.feelsLike, 10),
        condition: data.text,
        conditionCode: data.icon,
        humidity: parseInt(data.humidity, 10),
        windSpeed: data.windSpeed + 'km/h',
        windDirection: data.windDir,
        uvIndex: parseInt(data.uvIndex, 10),
        updateTime: response.updateTime
      };
    } catch (error) {
      console.error('获取实时天气失败:', error);
      throw new Error('获取天气数据失败');
    }
  }

  async getForecast(location, days) {
    days = days || 3;
    const url = this.BASE_URL + '/weather/3d?location=' + encodeURIComponent(location) + '&key=' + this.API_KEY;
    
    try {
      const response = await this.request(url);
      const dailyList = response.daily;
      
      return dailyList.map(day => ({
        date: day.fxDate,
        tempMax: parseInt(day.tempMax, 10),
        tempMin: parseInt(day.tempMin, 10),
        conditionDay: day.textDay,
        conditionNight: day.textNight,
        conditionCodeDay: day.iconDay,
        windDirection: day.windDirDay,
        windSpeed: day.windSpeedDay + 'km/h',
        humidity: parseInt(day.humidity, 10),
        uvIndex: parseInt(day.uvIndex, 10),
        precip: parseInt(day.precip, 10)
      }));
    } catch (error) {
      console.error('获取天气预报失败:', error);
      throw new Error('获取天气预报失败');
    }
  }

  request(url) {
    return new Promise((resolve, reject) => {
      wx.request({
        url,
        method: 'GET',
        success: (res) => {
          if (res.statusCode === 200 && res.data.code === '200') {
            resolve(res.data);
          } else {
            reject(new Error(res.data.msg || 'API请求失败'));
          }
        },
        fail: (err) => reject(new Error('网络请求失败: ' + err.errMsg))
      });
    });
  }
}

module.exports = QWeatherService;
