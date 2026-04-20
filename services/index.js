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
  
  async getCurrentWeather(cityName) {
    return this.weatherService.getCurrentWeather(cityName);
  }
  
  async getForecast(cityName, days) {
    return this.weatherService.getForecast(cityName, days);
  }
}

// 服务定位器
const serviceLocator = {
  weatherService: new WeatherServiceAdapter(),
  clothingService: new BasicClothingService(),
  luckyColorService: FiveElementsLuckyColorService,
  
  async getCurrentWeather(cityName) {
    return this.weatherService.getCurrentWeather(cityName);
  },
  
  async getForecast(cityName, days) {
    return this.weatherService.getForecast(cityName, days);
  },
  
  getClothingAdvice(currentWeather) {
    return this.clothingService.getCurrentAdvice(currentWeather);
  },
  
  getTodayLuckyColor() {
    const now = new Date();
    return this.luckyColorService.getLuckyColorInfo(now.getFullYear(), now.getMonth() + 1, now.getDate());
  }
};

module.exports = {
  serviceLocator
};
