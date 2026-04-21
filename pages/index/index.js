// 页面逻辑
const serviceLocator = require('../../services/index').serviceLocator;

// 城市列表
const CITY_LIST = [
  { region: '华北', cities: ['北京', '天津', '石家庄', '太原', '呼和浩特', '济南', '青岛', '沈阳', '大连', '长春', '哈尔滨'] },
  { region: '华东', cities: ['上海', '苏州', '杭州', '无锡', '宁波', '温州', '福州', '泉州', '南京', '合肥', '南昌'] },
  { region: '华南', cities: ['广州', '深圳', '东莞', '佛山', '厦门', '海口', '三亚', '南宁'] },
  { region: '华中', cities: ['武汉', '长沙', '郑州'] },
  { region: '西南', cities: ['成都', '重庆', '贵阳', '昆明', '拉萨'] },
  { region: '西北', cities: ['兰州', '西宁', '银川', '乌鲁木齐', '西安'] }
];

// 城市坐标数据（纬度, 经度）
const CITY_COORDS = {
  '北京': [39.9042, 116.4074],
  '天津': [39.1256, 117.1909],
  '石家庄': [38.0428, 114.5149],
  '太原': [37.8706, 112.5489],
  '呼和浩特': [40.8414, 111.7519],
  '济南': [36.6512, 117.1205],
  '青岛': [36.0671, 120.3826],
  '沈阳': [41.8057, 123.4328],
  '大连': [38.9140, 121.6147],
  '长春': [43.8171, 125.3235],
  '哈尔滨': [45.8038, 126.5340],
  '上海': [31.2304, 121.4737],
  '苏州': [31.2989, 120.5853],
  '杭州': [30.2741, 120.1551],
  '无锡': [31.4912, 120.3119],
  '宁波': [29.8683, 121.5440],
  '温州': [28.0006, 120.6994],
  '福州': [26.0745, 119.2965],
  '泉州': [24.8742, 118.6756],
  '南京': [32.0603, 118.7969],
  '合肥': [31.8206, 117.2272],
  '南昌': [28.6829, 115.8579],
  '广州': [23.1291, 113.2644],
  '深圳': [22.5431, 114.0579],
  '东莞': [23.0469, 113.7633],
  '佛山': [23.0218, 113.1219],
  '厦门': [24.4798, 118.0894],
  '海口': [20.0444, 110.3497],
  '三亚': [18.2528, 109.5117],
  '南宁': [22.8170, 108.3665],
  '武汉': [30.5928, 114.3055],
  '长沙': [28.2282, 112.9388],
  '郑州': [34.7466, 113.6253],
  '成都': [30.5728, 104.0668],
  '重庆': [29.5630, 106.5516],
  '贵阳': [26.6470, 106.6302],
  '昆明': [25.0406, 102.7129],
  '拉萨': [29.6500, 91.1000],
  '兰州': [36.0611, 103.8343],
  '西宁': [36.6171, 101.7782],
  '银川': [38.4872, 106.2309],
  '乌鲁木齐': [43.8256, 87.6168],
  '西安': [34.3416, 108.9398]
};

// 计算两点之间的距离（简化版，使用球面距离）
function calcDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // 地球半径（公里）
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// 根据坐标找最近的城市
function findNearestCity(latitude, longitude) {
  let minDist = Infinity;
  let nearestCity = '北京';
  
  for (const [city, coords] of Object.entries(CITY_COORDS)) {
    const dist = calcDistance(latitude, longitude, coords[0], coords[1]);
    if (dist < minDist) {
      minDist = dist;
      nearestCity = city;
    }
  }
  
  console.log('最近城市:', nearestCity, '距离:', minDist.toFixed(1), 'km');
  return nearestCity;
}

// 格式化日期为 YYYY-MM-DD
function formatDate(date) {
  const y = date.getFullYear();
  const m = (date.getMonth() + 1).toString().padStart(2, '0');
  const d = date.getDate().toString().padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// 日期加减天数
function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

Page({
  data: {
    cityName: '北京',
    isLocating: false,
    showCityModal: false,
    showDatePicker: false,
    cityList: CITY_LIST,
    
    // 当前选择的日期
    currentDate: formatDate(new Date()),
    displayDate: '4月21日 周二',
    dateStart: formatDate(new Date()),
    dateEnd: formatDate(addDays(new Date(), 6)),
    
    currentWeather: {
      temp: 0,
      feelsLike: 0,
      condition: '加载中...',
      humidity: 0,
      windSpeed: '0km/h',
      uvIndex: 0
    },
    
    clothingAdvice: {
      level: 0,
      sensation: '加载中',
      suggestion: '正在获取穿衣建议...',
      topWear: '-',
      bottomWear: '-',
      shoes: '-',
      accessories: [],
      tips: []
    },
    
    luckyColor: {
      date: '加载中...',
      lunarDate: '',
      ganzhi: '',
      fiveElements: '-',
      greatColors: [],
      goodColors: [],
      luckyNumbers: []
    },
    
    forecasts: [],
    
    levelText: {
      sheng: '大吉',
      tong: '次吉',
      ping: '平平',
      shengwo: '慎用',
      ke: '不宜'
    },

    // 温度偏好：-2偏冷到+2偏热，0为中性
    tempPreference: 0,

    // 幸运色帮助弹窗
    showLuckyHelp: false,
    luckyHelp: {
      wuxing: '根据日柱地支判断当日五行大环境气场。地支共12个，对应五行：寅卯属木、巳午属火、申酉属金、亥子属水、辰戌丑未属土。例如日柱为"戊子"，地支"子"属水，则当日五行属水。',
      color: '大吉色：生扶日柱五行的相生颜色（水生木，故木行绿色系为水日大吉）。次吉色：日柱五行本身的颜色（水行黑色/蓝色系为次吉）。',
      number: '根据日柱地支计算：子1、丑2、寅3、卯4、辰5、巳6、午7、未8、申9、酉10、戌11、亥12（模10取1-10）。如子=1，则幸运数为1及相关数理组合。'
    }
  },

  onLoad() {
    this.initApp();
  },

  initApp() {
    // 设置当前日期显示和可选范围
    const today = new Date();
    const todayStr = formatDate(today);
    this.setData({
      currentDate: todayStr,
      displayDate: this.formatDisplayDate(todayStr),
      dateStart: todayStr,
      dateEnd: formatDate(addDays(today, 6))
    });

    // 优先使用保存的城市
    const savedCity = wx.getStorageSync('selectedCity');
    const savedTempPref = wx.getStorageSync('tempPreference');
    if (savedTempPref !== '') {
      this.setData({ tempPreference: savedTempPref });
    }
    if (savedCity) {
      this.updateCityAndLoad(savedCity);
    } else {
      // 没有保存的城市，自动定位
      this.doLocate();
    }
  },

  // 定位功能
  doLocate() {
    this.setData({ isLocating: true });
    
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        console.log('定位成功:', res.latitude, res.longitude);
        this.doReverseGeocode(res.latitude, res.longitude);
      },
      fail: (err) => {
        console.error('定位失败:', err);
        this.setData({ isLocating: false });
        // 定位失败时显示模拟定位选项
        wx.showActionSheet({
          itemList: ['使用北京（默认）', '使用上海', '使用广州', '使用深圳'],
          success: (res) => {
            const cities = ['北京', '上海', '广州', '深圳'];
            this.updateCityAndLoad(cities[res.tapIndex]);
          }
        });
      }
    });
  },

  // 根据坐标计算最近的城市（离线方案，无需API）
  doReverseGeocode(latitude, longitude) {
    console.log('使用本地坐标计算，坐标:', latitude, longitude);
    
    this.setData({ isLocating: false });
    
    // 使用本地城市坐标数据库计算最近城市
    const nearestCity = findNearestCity(latitude, longitude);
    this.updateCityAndLoad(nearestCity);
  },

  // 在城市列表中查找匹配的城市
  findCityInList(cityName) {
    for (const region of CITY_LIST) {
      if (region.cities.includes(cityName)) {
        return cityName;
      }
    }
    // 模糊匹配
    for (const region of CITY_LIST) {
      for (const city of region.cities) {
        if (cityName.includes(city) || city.includes(cityName)) {
          return city;
        }
      }
    }
    return null;
  },

  // 更新城市并加载数据
  updateCityAndLoad(cityName) {
    this.setData({ cityName, showCityModal: false });
    wx.setStorageSync('selectedCity', cityName);
    this.loadWeatherData();
    this.loadLuckyColor();
  },

  // 加载天气数据（使用当前选择日期）
  async loadWeatherData() {
    const cityName = this.data.cityName;
    const currentDate = this.data.currentDate;
    wx.showLoading({ title: '加载中...' });
    
    try {
      const forecasts = await serviceLocator.getForecast(cityName, 7, currentDate);
      
      // 检查是否选择了今天
      const today = formatDate(new Date());
      const isToday = currentDate === today;
      
      let currentWeather;
      if (isToday) {
        // 今天使用实时天气 + 预报中的温度区间
        currentWeather = await serviceLocator.getCurrentWeather(cityName, currentDate);
        // 补充温度区间
        const todayForecast = forecasts.find(f => f.date === currentDate) || forecasts[0];
        if (todayForecast) {
          currentWeather.tempMax = todayForecast.tempMax;
          currentWeather.tempMin = todayForecast.tempMin;
          currentWeather.temp = todayForecast.tempMin + '°~' + todayForecast.tempMax + '°';
        }
      } else {
        // 非今天使用预报数据中匹配日期的天气
        // 统一日期格式进行匹配：YYYY-MM-DD
        const forecast = forecasts.find(f => f.date === currentDate) || forecasts[0];
        
        currentWeather = {
          temp: forecast.tempMin + '°~' + forecast.tempMax + '°',
          tempMax: forecast.tempMax,
          tempMin: forecast.tempMin,
          feelsLike: forecast.tempMin,
          condition: forecast.conditionDay,
          conditionCode: forecast.conditionCodeDay,
          humidity: forecast.humidity,
          windSpeed: forecast.windScaleDay + '级',
          windDirection: forecast.windDirectionDay,
          uvIndex: forecast.uvIndex,
          updateTime: forecast.date + ' 预报'
        };
      }
      
      const clothingAdvice = serviceLocator.getClothingAdvice(currentWeather);
      
      // 在加载时就格式化日期
      const formattedForecasts = forecasts.slice(0, 4).map(f => ({
        ...f,
        shortDate: this.getShortDate(f.date)
      }));
      
      this.setData({ currentWeather, clothingAdvice, forecasts: formattedForecasts });
    } catch (error) {
      console.error('加载天气数据失败:', error);
      wx.showToast({ title: '获取天气失败', icon: 'none' });
    } finally {
      wx.hideLoading();
    }
  },

  // 加载幸运色（使用当前选择日期）
  loadLuckyColor() {
    try {
      const date = new Date(this.data.currentDate);
      const luckyColor = serviceLocator.getTodayLuckyColor(date.getFullYear(), date.getMonth() + 1, date.getDate());
      this.setData({ luckyColor });
    } catch (error) {
      console.error('获取幸运色失败:', error);
    }
  },

  // 日期选择相关
  onSelectDate() {
    this.setData({ showDatePicker: true });
  },

  onCloseDatePicker() {
    this.setData({ showDatePicker: false });
  },

  onPreDay() {
    const current = new Date(this.data.currentDate);
    const minDate = new Date(this.data.dateStart);
    if (current <= minDate) return; // 不能再往前
    
    const newDate = addDays(current, -1);
    this.setData({
      currentDate: formatDate(newDate),
      displayDate: this.formatDisplayDate(formatDate(newDate))
    });
    this.loadWeatherData();
    this.loadLuckyColor();
  },

  onNextDay() {
    const current = new Date(this.data.currentDate);
    const maxDate = new Date(this.data.dateEnd);
    if (current >= maxDate) return; // 不能再往后
    
    const newDate = addDays(current, 1);
    this.setData({
      currentDate: formatDate(newDate),
      displayDate: this.formatDisplayDate(formatDate(newDate))
    });
    this.loadWeatherData();
    this.loadLuckyColor();
  },

  onDateChange(e) {
    const newDate = e.detail.value;
    this.setData({
      currentDate: newDate,
      showDatePicker: false,
      displayDate: this.formatDisplayDate(newDate)
    });
    this.loadWeatherData();
    this.loadLuckyColor();
  },

  // 打开城市选择弹窗
  onSelectCity() {
    this.setData({ showCityModal: true });
  },

  // 关闭城市选择弹窗
  onCloseCityModal() {
    this.setData({ showCityModal: false });
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 空函数，用于阻止事件冒泡
  },

  // 选择城市
  onChooseCity(e) {
    const city = e.currentTarget.dataset.city;
    this.updateCityAndLoad(city);
  },

  // 格式化日期显示
  formatDisplayDate(dateStr) {
    const date = new Date(dateStr);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const weekday = weekdays[date.getDay()];
    return `${month}月${day}日 ${weekday}`;
  },

  // 获取预报日期的简短格式
  getShortDate(dateStr) {
    console.log('getShortDate called with:', dateStr, typeof dateStr);
    if (!dateStr || dateStr === 'undefined') return '未知';
    
    // 今天/明天判断
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;
    
    if (dateStr === todayStr) return '今天';
    if (dateStr === tomorrowStr) return '明天';
    
    // 解析其他日期
    const parts = dateStr.split('-');
    if (parts.length >= 3) {
      const day = parseInt(parts[2], 10);
      const month = parseInt(parts[1], 10);
      const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
      const weekdayIndex = new Date(parseInt(parts[0], 10), month - 1, day).getDay();
      return `${month}/${day} ${weekdays[weekdayIndex]}`;
    }
    
    return dateStr;
  },

  // 温度偏好反馈
  onFeedback(e) {
    const type = e.currentTarget.dataset.type;
    let { tempPreference } = this.data;

    if (type === 'set') {
      // 直接设置偏好值
      tempPreference = parseInt(e.currentTarget.dataset.value, 10);
    } else if (type === 'reset') {
      tempPreference = 0;
    } else if (type === 'cooler') {
      tempPreference = Math.max(-2, tempPreference - 1);
    } else if (type === 'warmer') {
      tempPreference = Math.min(2, tempPreference + 1);
    }

    this.setData({ tempPreference });
    wx.setStorageSync('tempPreference', tempPreference);

    // 应用新的偏好重新计算穿衣建议
    const clothingAdvice = serviceLocator.getClothingAdvice(this.data.currentWeather, tempPreference);
    this.setData({ clothingAdvice });
  },

  // 打开幸运色帮助弹窗
  onShowLuckyHelp() {
    this.setData({ showLuckyHelp: true });
  },

  // 关闭幸运色帮助弹窗
  onCloseLuckyHelp() {
    this.setData({ showLuckyHelp: false });
  }
});