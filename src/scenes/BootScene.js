// 启动场景 - 加载资源和初始化
export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }
  
  preload() {
    // 这里可以加载字体或其他资源
    // 由于我们使用纯代码绘制，大部分资源通过代码生成
    
    // 创建加载进度条
    this.createLoadingBar();
    
    // 模拟加载延迟
    this.load.on('complete', () => {
      this.loadingBar.destroy();
      this.loadingText.destroy();
    });
  }
  
  createLoadingBar() {
    const { width, height } = this.scale;
    
    this.loadingText = this.add.text(width / 2, height / 2 - 30, '加载中...', {
      fontSize: '24px',
      fontFamily: 'Arial',
      color: '#FFFFFF'
    }).setOrigin(0.5);
    
    this.loadingBar = this.add.rectangle(
      width / 2,
      height / 2,
      200,
      20,
      0xFFFFFF
    );
    
    this.loadingBar.setStrokeStyle(2, 0x000000);
  }
  
  create() {
    // 初始化音频管理器（通过用户交互触发）
    this.input.once('pointerdown', () => {
      import('../audio/audioManager.js').then(module => {
        module.audioManager.handleUserInteraction();
      });
    });
    
    // 监听键盘事件也触发音频初始化
    this.input.keyboard?.once('keydown', () => {
      import('../audio/audioManager.js').then(module => {
        module.audioManager.handleUserInteraction();
      });
    });
    
    // 延迟一下进入菜单场景
    this.time.delayedCall(500, () => {
      this.scene.start('MenuScene');
    });
  }
}

export default BootScene;
