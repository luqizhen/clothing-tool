// 服务导出

// Mock天气服务
const MockWeatherService = require('./impl/MockWeatherService');

// 穿衣建议服务
const BasicClothingService = require('./impl/BasicClothingService');

// 幸运色服务
const FiveElementsLuckyColorService = require('./impl/FiveElementsLuckyColorService');

// 天气服务适配器
class WeatherServiceAdapter {
  constructor() {
    this.weatherService = new MockWeatherService();
  }
  
  async getCurrentWeather(cityName, dateStr) {
    return this.weatherService.getCurrentWeather(cityName, dateStr);
  }
  
  async getForecast(cityName, days, startDateStr) {
    return this.weatherService.getForecast(cityName, days, startDateStr);
  }
}

// 服务定位器
const serviceLocator = {
  weatherService: new WeatherServiceAdapter(),
  clothingService: new BasicClothingService(),
  luckyColorService: FiveElementsLuckyColorService,
  
  async getCurrentWeather(cityName, dateStr) {
    return this.weatherService.getCurrentWeather(cityName, dateStr);
  },
  
  async getForecast(cityName, days, startDateStr) {
    return this.weatherService.getForecast(cityName, days, startDateStr);
  },
  
  getClothingAdvice(currentWeather) {
    return this.clothingService.getCurrentAdvice(currentWeather);
  },
  
  getTodayLuckyColor(year, month, day) {
    return this.luckyColorService.getLuckyColorInfo(year, month, day);
  }
};

module.exports = {
  serviceLocator
};