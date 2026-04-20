# 穿衣天气助手 - 微信小程序

一款根据天气预报智能推荐穿衣搭配和幸运色的微信小程序。

## 功能特性

- **天气查询**：获取实时天气和未来预报
- **穿衣推荐**：根据温度、天气状况智能推荐穿着
- **幸运色**：基于五行学说计算每日幸运色

## 项目结构

```
miniprogram/
├── services/                    # 服务层
│   ├── interfaces/            # 服务接口定义
│   │   ├── IWeatherService.ts   # 天气服务接口
│   │   ├── IClothingService.ts  # 穿衣服务接口
│   │   └── ILuckyColorService.ts # 幸运色服务接口
│   ├── impl/                   # 服务实现
│   │   ├── QWeatherService.ts           # 和风天气实现
│   │   ├── BasicClothingService.ts      # 基础穿衣服务
│   │   ├── FiveElementsLuckyColorService.ts # 五行幸运色服务
│   │   └── MockWeatherService.ts        # Mock测试服务
│   ├── ServiceLocator.ts       # 服务定位器
│   └── index.ts                # 统一导出
├── pages/
│   └── index/                  # 首页
│       ├── index.wxml
│       ├── index.wxss
│       ├── index.js
│       └── index.json
├── app.js
├── app.json
└── app.wxss
```

## 接口设计

本项目采用**接口抽象**设计模式，便于未来扩展和切换实现：

### 1. 天气服务接口 (IWeatherService)

```typescript
interface IWeatherService {
  getCurrentWeather(location: string): Promise<CurrentWeather>;
  getForecast(location: string, days?: number): Promise<ForecastWeather[]>;
}
```

**可切换实现**：
- `QWeatherService` - 和风天气API
- `MockWeatherService` - 开发测试用Mock数据

### 2. 穿衣建议服务接口 (IClothingService)

```typescript
interface IClothingService {
  getCurrentAdvice(weather: CurrentWeather): ClothingAdvice;
  getForecastAdvice(forecasts: ForecastWeather[]): ClothingAdvice[];
  getDressingIndex(temp: number): number;
  getClothingTypes(weather: CurrentWeather | ForecastWeather): ClothingType[];
}
```

**可切换实现**：
- `BasicClothingService` - 基于规则的穿衣建议
- 未来可扩展：`AIClothingService` - AI智能推荐

### 3. 幸运色服务接口 (ILuckyColorService)

```typescript
interface ILuckyColorService {
  getTodayLuckyColor(date?: Date, birthDate?: Date): LuckyColorResult;
  getLuckyColorByDate(date: Date): LuckyColorResult;
  getFiveElementsColors(date: Date): FiveElementsLuckyColors;
}
```

**可切换实现**：
- `FiveElementsLuckyColorService` - 五行穿衣法
- 未来可扩展：`ConstellationLuckyColorService` - 星座幸运色

## 服务切换

通过 `ServiceLocator` 可以轻松切换服务实现：

```typescript
import { serviceLocator } from './services/ServiceLocator';
import { MockWeatherService } from './services/impl/MockWeatherService';

// 切换为Mock服务
serviceLocator.registerWeatherService(new MockWeatherService());
```

## 穿衣指数对照表

| 级别 | 温度范围 | 体感 | 推荐穿着 |
|------|----------|------|----------|
| 1级 | >28°C | 炎热 | 短袖、短裙、短裤 |
| 2级 | 24-28°C | 热舒适 | 薄长裙、薄T恤 |
| 3级 | 21-24°C | 舒适 | 单层短套装、T恤 |
| 4级 | 18-21°C | 凉舒适 | 夹克、风衣 |
| 5级 | 15-18°C | 温凉 | 大衣、毛衣 |
| 6级 | 11-15°C | 凉 | 毛衣、风衣 |
| 7级 | 6-11°C | 冷 | 棉衣、羽绒服 |
| 8级 | <6°C | 寒冷 | 厚羽绒服全套 |

## 五行幸运色算法

基于中国传统五行学说：

| 五行 | 代表色 | 颜色列表 |
|------|--------|----------|
| 木 | 绿色系 | 绿色、青色、翠色 |
| 火 | 红色系 | 红色、粉色、橙色 |
| 土 | 黄色系 | 黄色、咖啡色、棕色 |
| 金 | 白色系 | 白色、银色、杏色 |
| 水 | 黑色系 | 黑色、蓝色、灰色 |

**计算方法**：
1. 获取当日日期 → 天干地支
2. 取日柱地支对应的五行
3. 根据五行生克关系确定颜色吉凶

## 天气API

推荐使用**和风天气**：

- 注册地址：https://dev.qweather.com
- 免费额度：1000次/天
- 文档：https://dev.qweather.com/docs/start/

配置API Key：
```typescript
// miniprogram/services/impl/QWeatherService.ts
const HEWEATHER_CONFIG = {
  API_KEY: 'YOUR_API_KEY_HERE'  // 替换为你的Key
};
```

## 开发指南

### 1. 安装依赖

```bash
# 安装微信开发者工具
# 下载地址: https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html
```

### 2. 导入项目

1. 打开微信开发者工具
2. 选择「导入项目」
3. 选择本项目目录
4. 使用测试AppID或注册自己的AppID

### 3. 配置合法域名

在微信小程序管理后台 → 开发 → 开发设置 → 服务器域名：

```
https://devapi.qweather.com
```

### 4. 运行项目

1. 点击「编译」
2. 在模拟器中查看效果

## 扩展指南

### 添加新的天气服务

1. 实现 `IWeatherService` 接口
2. 在 `ServiceLocator` 中注册

```typescript
// services/impl/NewWeatherService.ts
export class NewWeatherService implements IWeatherService {
  // 实现接口方法...
}

// 使用新服务
import { serviceLocator } from './ServiceLocator';
serviceLocator.registerWeatherService(new NewWeatherService());
```

### 添加新的幸运色算法

```typescript
// services/impl/ConstellationLuckyColorService.ts
export class ConstellationLuckyColorService implements ILuckyColorService {
  // 实现接口方法...
}

// 使用新服务
serviceLocator.registerLuckyColorService(new ConstellationLuckyColorService());
```

## 技术栈

- **框架**：微信小程序原生开发
- **语言**：TypeScript
- **架构**：接口抽象 + 依赖注入

## 参考资料

- [和风天气API文档](https://dev.qweather.com/docs/start/)
- [五行穿衣算法原理](https://blog.csdn.net/ktucms/article/details/144280847)
- [温度穿衣对照表](https://www.tianqi.com/news/300253.html)

## License

MIT
