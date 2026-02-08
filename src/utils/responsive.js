// 响应式工具类 - 处理不同屏幕尺寸的适配
export class ResponsiveManager {
  constructor() {
    this.baseWidth = 320;
    this.baseHeight = 480;
    this.minRatio = 9 / 16;
    this.maxRatio = 16 / 9;
  }

  // 获取设备类型
  static getDeviceType() {
    const ua = navigator.userAgent;
    if (/iPad|iPhone|iPod/.test(ua) && !window.MSStream) {
      return 'ios';
    } else if (/Android/.test(ua)) {
      return 'android';
    }
    return 'desktop';
  }

  // 检测是否为触摸设备
  static isTouchDevice() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }

  // 计算游戏画布尺寸
  calculateDimensions() {
    const devicePixelRatio = window.devicePixelRatio || 1;
    // 使用 CSS 像素计算比例，但 Canvas 内部将使用物理像素
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const windowRatio = windowWidth / windowHeight;

    let gameWidth, gameHeight;

    if (windowRatio > this.maxRatio) {
      // 屏幕太宽，以高度为基准
      gameHeight = windowHeight;
      gameWidth = gameHeight * this.maxRatio;
    } else if (windowRatio < this.minRatio) {
      // 屏幕太高，以宽度为基准
      gameWidth = windowWidth;
      gameHeight = gameWidth / this.minRatio;
    } else {
      // 在合理范围内，适应窗口
      if (windowRatio > 1) {
        // 横屏
        gameHeight = Math.min(windowHeight, 480);
        gameWidth = gameHeight * windowRatio;
      } else {
        // 竖屏
        gameWidth = Math.min(windowWidth, 320);
        gameHeight = gameWidth / windowRatio;
      }
    }

    // 确保最小尺寸
    gameWidth = Math.max(gameWidth, 240);
    gameHeight = Math.max(gameHeight, 360);

    // 计算缩放比例
    const scaleX = gameWidth / this.baseWidth;
    const scaleY = gameHeight / this.baseHeight;
    const scale = Math.min(scaleX, scaleY);

    return {
      width: Math.floor(gameWidth),
      height: Math.floor(gameHeight),
      scale: scale,
      scaleX: scaleX,
      scaleY: scaleY,
      isLandscape: windowRatio > 1,
      deviceType: ResponsiveManager.getDeviceType(),
      isTouch: ResponsiveManager.isTouchDevice(),
      devicePixelRatio: devicePixelRatio  // 添加设备像素比信息
    };
  }

  // 获取安全的游戏区域（避开刘海屏等）
  getSafeArea() {
    const dims = this.calculateDimensions();
    
    // iOS 安全区域处理
    let safeTop = 0;
    let safeBottom = 0;
    
    if (dims.deviceType === 'ios') {
      safeTop = 44; // 状态栏高度
      safeBottom = 34; // 底部指示器
    } else if (dims.deviceType === 'android') {
      safeTop = 24;
      safeBottom = 0;
    }

    return {
      ...dims,
      safeTop,
      safeBottom,
      safeHeight: dims.height - safeTop - safeBottom
    };
  }

  // 坐标转换：从基础坐标到屏幕坐标
  toScreenX(x, dimensions) {
    return x * dimensions.scaleX;
  }

  toScreenY(y, dimensions) {
    return y * dimensions.scaleY;
  }

  // 监听尺寸变化
  onResize(callback) {
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        callback(this.calculateDimensions());
      }, 100);
    });

    // 方向变化监听
    window.addEventListener('orientationchange', () => {
      setTimeout(() => {
        callback(this.calculateDimensions());
      }, 300);
    });
  }
}

export default ResponsiveManager;
