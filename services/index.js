// 服务导出

// Mock天气服务
const MockWeatherService = require('./impl/MockWeatherService');

// 和风天气服务
const QWeatherService = require('./impl/QWeatherService');

// 穿衣建议服务
const BasicClothingService = require('./impl/BasicClothingService');

// 幸运色服务
const FiveElementsLuckyColorService = require('./impl/FiveElementsLuckyColorService');

// 是否使用真实API（设置为true使用和风天气，false使用模拟数据）
const USE_REAL_API = true;

// 城市坐标映射表（经度,纬度）
const CITY_COORDS = {
  '北京': [116.41, 39.92],
  '天津': [117.19, 39.12],
  '石家庄': [114.51, 38.04],
  '太原': [112.55, 37.87],
  '呼和浩特': [111.75, 40.84],
  '济南': [117.12, 36.65],
  '青岛': [120.38, 36.07],
  '沈阳': [123.43, 41.81],
  '大连': [121.61, 38.91],
  '长春': [125.32, 43.82],
  '哈尔滨': [126.53, 45.80],
  '上海': [121.47, 31.23],
  '苏州': [120.59, 31.30],
  '杭州': [120.16, 30.27],
  '无锡': [120.31, 31.49],
  '宁波': [121.54, 29.87],
  '温州': [120.70, 28.00],
  '福州': [119.30, 26.07],
  '泉州': [118.68, 24.87],
  '南京': [118.80, 32.06],
  '合肥': [117.23, 31.82],
  '南昌': [115.86, 28.68],
  '广州': [113.26, 23.13],
  '深圳': [114.06, 22.54],
  '东莞': [113.76, 23.05],
  '佛山': [113.12, 23.02],
  '厦门': [118.09, 24.48],
  '海口': [110.35, 20.04],
  '三亚': [109.51, 18.25],
  '南宁': [108.37, 22.82],
  '武汉': [114.31, 30.59],
  '长沙': [112.94, 28.23],
  '郑州': [113.63, 34.75],
  '成都': [104.07, 30.57],
  '重庆': [106.55, 29.56],
  '贵阳': [106.63, 26.65],
  '昆明': [102.71, 25.04],
  '拉萨': [91.10, 29.65],
  '兰州': [103.83, 36.06],
  '西宁': [101.78, 36.62],
  '银川': [106.23, 38.49],
  '乌鲁木齐': [87.62, 43.83],
  '西安': [108.94, 34.34]
};

// 天气服务适配器
class WeatherServiceAdapter {
  constructor() {
    this.weatherService = USE_REAL_API ? new QWeatherService() : new MockWeatherService();
  }

  // 获取城市的经纬度坐标
  getLocation(cityName) {
    if (CITY_COORDS[cityName]) {
      return CITY_COORDS[cityName].join(',');
    }
    // 默认返回北京坐标
    return '116.41,39.92';
  }

  async getCurrentWeather(cityName, dateStr) {
    if (USE_REAL_API) {
      const location = this.getLocation(cityName);
      return this.weatherService.getCurrentWeather(location);
    }
    return this.weatherService.getCurrentWeather(cityName, dateStr);
  }

  async getForecast(cityName, days, startDateStr) {
    if (USE_REAL_API) {
      const location = this.getLocation(cityName);
      return this.weatherService.getForecast(location, days);
    }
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

  getClothingAdvice(currentWeather, tempPreference = 0) {
    return this.clothingService.getCurrentAdvice(currentWeather, tempPreference);
  },

  getTodayLuckyColor(year, month, day) {
    return this.luckyColorService.getLuckyColorInfo(year, month, day);
  }
};

module.exports = {
  serviceLocator,
  CITY_COORDS
};
