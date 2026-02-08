import { audioManager } from '../audio/audioManager.js';

// 主菜单场景
export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }
  
  create() {
    const { width, height } = this.scale;
    
    // 获取当前主题
    this.currentTheme = localStorage.getItem('flappyTheme') || 'day';
    
    // 创建背景
    this.createBackground(width, height);
    
    // 创建云朵
    this.createClouds();
    
    // 创建地面
    this.createGround(width, height);
    
    // 创建标题
    this.createTitle(width, height);
    
    // 创建最高分显示
    this.createHighScore(width, height);
    
    // 创建开始按钮
    this.createStartButton(width, height);
    
    // 创建主题切换按钮
    this.createThemeButton(width, height);
    
    // 创建音效开关按钮
    this.createSoundButton(width, height);
    
    // 创建装饰小鸟
    this.createDecorativeBird(width, height);
    
    // 添加输入监听
    this.setupInput();
  }
  
  createBackground(width, height) {
    const colors = this.currentTheme === 'night' 
      ? [0x0B1026, 0x1a1a2e, 0x16213e]
      : [0x4EC0CA, 0x87CEEB, 0xB0E0E6];
    
    // 创建渐变背景
    this.background = this.add.graphics();
    for (let i = 0; i < colors.length; i++) {
      this.background.fillStyle(colors[i], 1);
      this.background.fillRect(0, height * i / colors.length, width, height / colors.length + 1);
    }
    
    // 如果是夜间主题，添加星星
    if (this.currentTheme === 'night') {
      this.createStars(width, height);
    }
  }
  
  createStars(width, height) {
    this.stars = [];
    for (let i = 0; i < 50; i++) {
      const x = Phaser.Math.Between(0, width);
      const y = Phaser.Math.Between(0, height * 0.7);
      const size = Phaser.Math.Between(1, 3);
      const star = this.add.circle(x, y, size, 0xFFFFFF, Phaser.Math.FloatBetween(0.3, 1));
      
      // 闪烁动画
      this.tweens.add({
        targets: star,
        alpha: { from: 0.3, to: 1 },
        duration: Phaser.Math.Between(1000, 3000),
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
      
      this.stars.push(star);
    }
  }
  
  createClouds() {
    this.clouds = [];
    const cloudPositions = [
      { x: 50, y: 80, scale: 1 },
      { x: 250, y: 120, scale: 0.7 },
      { x: 180, y: 60, scale: 0.5 }
    ];
    
    cloudPositions.forEach(pos => {
      const cloud = this.createCloud(pos.x, pos.y, pos.scale);
      this.clouds.push(cloud);
    });
  }
  
  createCloud(x, y, scale) {
    const container = this.add.container(x, y);
    container.setScale(scale);
    
    const color = this.currentTheme === 'night' ? 0xFFFFFF : 0xFFFFFF;
    const alpha = this.currentTheme === 'night' ? 0.3 : 0.9;
    
    // 云的主体（几个圆形组合）
    const parts = [
      { x: 0, y: 0, r: 20 },
      { x: 15, y: -5, r: 18 },
      { x: 30, y: 0, r: 20 },
      { x: 15, y: 5, r: 15 }
    ];
    
    parts.forEach(part => {
      const circle = this.add.circle(part.x, part.y, part.r, color, alpha);
      container.add(circle);
    });
    
    // 云移动动画
    this.tweens.add({
      targets: container,
      x: x + 30,
      duration: 4000 + Math.random() * 2000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    
    return container;
  }
  
  createGround(width, height) {
    const groundY = height - 80;
    const groundColor = this.currentTheme === 'night' ? 0x2d3436 : 0xded895;
    
    // 地面主体
    this.ground = this.add.rectangle(width / 2, groundY + 40, width, 80, groundColor);
    
    // 地面纹理
    this.groundDetail = this.add.graphics();
    this.groundDetail.fillStyle(groundColor, 1);
    this.groundDetail.fillRect(0, groundY, width, 80);
    
    // 草地顶部
    const grassColor = this.currentTheme === 'night' ? 0x27ae60 : 0x73BF2E;
    this.grass = this.add.rectangle(width / 2, groundY, width, 16, grassColor);
    
    // 草地装饰
    for (let i = 0; i < width; i += 20) {
      const h = Phaser.Math.Between(3, 6);
      this.groundDetail.fillStyle(grassColor, 1);
      this.groundDetail.fillRect(i, groundY - h, 4, h);
    }
  }
  
  createTitle(width, height) {
    const titleText = 'FLAPPY BIRD';
    const title = this.add.text(width / 2, height * 0.25, titleText, {
      fontSize: '42px',
      fontFamily: 'Arial Black, Arial, sans-serif',
      fontStyle: 'bold',
      color: '#FFFFFF',
      stroke: '#000000',
      strokeThickness: 6
    }).setOrigin(0.5);
    
    // 标题动画
    this.tweens.add({
      targets: title,
      scale: { from: 0.8, to: 1.1 },
      duration: 800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    
    // 副标题
    this.add.text(width / 2, height * 0.25 + 40, 'Vite + Phaser 3', {
      fontSize: '16px',
      fontFamily: 'Arial',
      color: '#FFFFFF'
    }).setOrigin(0.5);
  }
  
  createHighScore(width, height) {
    const highScore = localStorage.getItem('flappyHighScore') || 0;
    
    const badge = this.add.container(width / 2, height * 0.45);
    
    // 徽章背景
    const bg = this.add.rectangle(0, 0, 120, 40, 0xFFFFFF, 0.9);
    bg.setStrokeStyle(3, 0xFFD700);
    badge.add(bg);
    
    // 奖杯图标
    const trophy = this.add.text(-40, 0, '🏆', {
      fontSize: '24px'
    }).setOrigin(0.5);
    badge.add(trophy);
    
    // 分数文字
    const scoreText = this.add.text(15, 0, `${highScore}`, {
      fontSize: '24px',
      fontFamily: 'Arial Black',
      color: '#FF6B35',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    badge.add(scoreText);
    
    // 标签
    this.add.text(width / 2, height * 0.45 - 30, '最高分', {
      fontSize: '14px',
      fontFamily: 'Arial',
      color: '#FFFFFF'
    }).setOrigin(0.5);
  }
  
  createStartButton(width, height) {
    const buttonY = height * 0.6;
    
    this.startButton = this.add.container(width / 2, buttonY);
    
    // 按钮背景
    const btnBg = this.add.rectangle(0, 0, 180, 50, 0x73BF2E);
    btnBg.setStrokeStyle(4, 0x5a9a24);
    btnBg.setInteractive({ useHandCursor: true });
    this.startButton.add(btnBg);
    
    // 按钮文字
    const btnText = this.add.text(0, 0, '开始游戏', {
      fontSize: '24px',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      color: '#FFFFFF'
    }).setOrigin(0.5);
    this.startButton.add(btnText);
    
    // 按钮交互
    btnBg.on('pointerdown', () => {
      audioManager.playClick();
      this.cameras.main.fade(300, 0, 0, 0);
      this.time.delayedCall(300, () => {
        this.scene.start('GameScene', { theme: this.currentTheme });
      });
    });
    
    btnBg.on('pointerover', () => {
      btnBg.setFillStyle(0x85d93a);
      this.startButton.setScale(1.05);
    });
    
    btnBg.on('pointerout', () => {
      btnBg.setFillStyle(0x73BF2E);
      this.startButton.setScale(1);
    });
    
    // 按钮动画
    this.tweens.add({
      targets: this.startButton,
      y: buttonY + 5,
      duration: 600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }
  
  createThemeButton(width, height) {
    const buttonY = height * 0.75;
    
    this.themeButton = this.add.container(width / 2, buttonY);
    
    // 按钮背景
    const btnBg = this.add.rectangle(0, 0, 140, 36, 0x3498db);
    btnBg.setStrokeStyle(3, 0x2980b9);
    btnBg.setInteractive({ useHandCursor: true });
    this.themeButton.add(btnBg);
    
    // 按钮图标
    const icon = this.currentTheme === 'day' ? '🌙' : '☀️';
    const btnIcon = this.add.text(-40, 0, icon, {
      fontSize: '20px'
    }).setOrigin(0.5);
    this.themeButton.add(btnIcon);
    
    // 按钮文字
    const btnText = this.add.text(15, 0, '切换主题', {
      fontSize: '16px',
      fontFamily: 'Arial',
      color: '#FFFFFF'
    }).setOrigin(0.5);
    this.themeButton.add(btnText);
    
    // 按钮交互
    btnBg.on('pointerdown', () => {
      audioManager.playClick();
      this.toggleTheme();
    });
    
    btnBg.on('pointerover', () => {
      btnBg.setFillStyle(0x5dade2);
    });
    
    btnBg.on('pointerout', () => {
      btnBg.setFillStyle(0x3498db);
    });
  }
  
  createSoundButton(width, height) {
    const buttonY = height * 0.85;
    
    this.soundButton = this.add.container(width - 50, buttonY);
    
    // 按钮背景
    const btnBg = this.add.circle(0, 0, 20, 0x95a5a6);
    btnBg.setInteractive({ useHandCursor: true });
    this.soundButton.add(btnBg);
    
    // 按钮图标
    const isMuted = audioManager.muted;
    const icon = isMuted ? '🔇' : '🔊';
    this.soundIcon = this.add.text(0, 0, icon, {
      fontSize: '20px'
    }).setOrigin(0.5);
    this.soundButton.add(this.soundIcon);
    
    // 按钮交互
    btnBg.on('pointerdown', () => {
      const muted = audioManager.toggleMute();
      this.soundIcon.setText(muted ? '🔇' : '🔊');
    });
  }
  
  createDecorativeBird(width, height) {
    const bird = this.add.container(width * 0.3, height * 0.4);
    
    // 鸟的身体
    const body = this.add.circle(0, 0, 12, 0xF4D03F);
    bird.add(body);
    
    // 眼睛
    const eyeWhite = this.add.circle(5, -5, 5, 0xFFFFFF);
    const eyePupil = this.add.circle(6, -5, 2, 0x000000);
    bird.add([eyeWhite, eyePupil]);
    
    // 嘴巴
    const beak = this.add.triangle(10, 2, 0, -4, 0, 4, 10, 0, 0xE67E22);
    bird.add(beak);
    
    // 翅膀
    const wing = this.add.ellipse(-3, 3, 10, 6, 0xFFFFFF);
    bird.add(wing);
    
    // 飞行动画
    this.tweens.add({
      targets: bird,
      y: height * 0.4 + 10,
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    
    // 翅膀扇动动画
    this.tweens.add({
      targets: wing,
      scaleY: 0.3,
      duration: 100,
      yoyo: true,
      repeat: -1
    });
  }
  
  toggleTheme() {
    this.currentTheme = this.currentTheme === 'day' ? 'night' : 'day';
    localStorage.setItem('flappyTheme', this.currentTheme);
    
    // 重新创建场景
    this.scene.restart();
  }
  
  setupInput() {
    // 空格键开始游戏
    this.input.keyboard?.on('keydown-SPACE', () => {
      audioManager.playClick();
      this.scene.start('GameScene', { theme: this.currentTheme });
    });
    
    // 点击屏幕开始
    this.input.on('pointerdown', (pointer) => {
      // 如果点击的不是按钮，开始游戏
      if (!pointer.button) {
        const objects = this.input.hitTestPointer(pointer);
        if (objects.length === 0) {
          audioManager.playClick();
          this.scene.start('GameScene', { theme: this.currentTheme });
        }
      }
    });
  }
}

export default MenuScene;
