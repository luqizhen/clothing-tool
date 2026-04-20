const MockWeatherService = require('./impl/MockWeatherService');
const BasicClothingService = require('./impl/BasicClothingService');
const FiveElementsLuckyColorService = require('./impl/FiveElementsLuckyColorService');

class ServiceLocator {
  constructor() {
    this._weatherService = new MockWeatherService();
    this._clothingService = new BasicClothingService();
    this._luckyColorService = new FiveElementsLuckyColorService();
  }

  registerWeatherService(service) {
    this._weatherService = service;
  }

  registerClothingService(service) {
    this._clothingService = service;
  }

  registerLuckyColorService(service) {
    this._luckyColorService = service;
  }

  async getCurrentWeather(location) {
    return this._weatherService.getCurrentWeather(location);
  }

  async getForecast(location, days) {
    days = days || 3;
    return this._weatherService.getForecast(location, days);
  }

  getClothingAdvice(weather) {
    return this._clothingService.getCurrentAdvice(weather);
  }

  getTodayLuckyColor() {
    return this._luckyColorService.getTodayLuckyColor();
  }
}

module.exports = new ServiceLocator();
