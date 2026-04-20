App({
  onLaunch() {
    console.log('穿衣天气助手已启动');
    const savedCity = wx.getStorageSync('selectedCity');
    if (savedCity) {
      console.log('已保存的城市:', savedCity);
    }
  }
});
