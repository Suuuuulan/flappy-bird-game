import { Bird } from '../entities/Bird.js';
import { PipeManager } from '../entities/Pipe.js';
import { audioManager } from '../audio/audioManager.js';

// 主游戏场景
export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }
  
  init(data) {
    this.currentTheme = data.theme || 'day';
    this.score = 0;
    this.gameStarted = false;
    this.gameOver = false;
    this.isPaused = false;
  }
  
  create() {
    const { width, height } = this.scale;
    
    // 创建背景
    this.createBackground(width, height);
    
    // 创建云朵
    this.createClouds();
    
    // 创建地面
    this.createGround(width, height);
    
    // 初始化管道管理器
    this.pipeManager = new PipeManager(this);
    
    // 创建鸟
    this.bird = new Bird(this, width * 0.3, height / 2);
    
    // 创建UI
    this.createUI(width, height);
    
    // 创建粒子系统
    this.createParticleSystem();
    
    // 设置输入
    this.setupInput();
    
    // 显示开始提示
    this.showStartPrompt(width, height);
    
    // 初始化音频
    audioManager.init();
  }
  
  createBackground(width, height) {
    const colors = this.currentTheme === 'night' 
      ? [0x0B1026, 0x1a1a2e, 0x16213e]
      : [0x4EC0CA, 0x87CEEB, 0xB0E0E6];
    
    this.background = this.add.graphics();
    for (let i = 0; i < colors.length; i++) {
      this.background.fillStyle(colors[i], 1);
      this.background.fillRect(0, height * i / colors.length, width, height / colors.length + 1);
    }
    
    if (this.currentTheme === 'night') {
      this.createStars(width, height);
    }
  }
  
  createStars(width, height) {
    for (let i = 0; i < 30; i++) {
      const x = Phaser.Math.Between(0, width);
      const y = Phaser.Math.Between(0, height * 0.7);
      const size = Phaser.Math.Between(1, 2);
      this.add.circle(x, y, size, 0xFFFFFF, Phaser.Math.FloatBetween(0.3, 0.8));
    }
  }
  
  createClouds() {
    this.clouds = [];
    for (let i = 0; i < 3; i++) {
      const cloud = this.createCloud(
        Phaser.Math.Between(0, this.scale.width),
        Phaser.Math.Between(50, 150),
        Phaser.Math.FloatBetween(0.5, 1)
      );
      this.clouds.push(cloud);
    }
  }
  
  createCloud(x, y, scale) {
    const container = this.add.container(x, y);
    container.setScale(scale);
    
    const color = 0xFFFFFF;
    const alpha = this.currentTheme === 'night' ? 0.2 : 0.8;
    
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
    
    return container;
  }
  
  createGround(width, height) {
    const groundY = height - 80;
    const groundColor = this.currentTheme === 'night' ? 0x2d3436 : 0xded895;
    const grassColor = this.currentTheme === 'night' ? 0x27ae60 : 0x73BF2E;
    
    // 地面图形
    this.groundGraphics = this.add.graphics();
    this.groundGraphics.fillStyle(groundColor, 1);
    this.groundGraphics.fillRect(0, groundY, width, 80);
    
    // 草地
    this.groundGraphics.fillStyle(grassColor, 1);
    this.groundGraphics.fillRect(0, groundY, width, 16);
    
    // 地面装饰线
    this.groundGraphics.fillStyle(grassColor, 0.5);
    for (let i = 0; i < width; i += 15) {
      const h = Phaser.Math.Between(2, 5);
      this.groundGraphics.fillRect(i, groundY - h, 3, h);
    }
    
    // 地面碰撞区域
    this.groundRect = new Phaser.Geom.Rectangle(0, groundY, width, 80);
  }
  
  createUI(width, height) {
    // 分数显示 - 设置高深度确保显示在最上层
    this.scoreContainer = this.add.container(width / 2, 50);
    this.scoreContainer.setDepth(100);
    
    this.scoreBg = this.add.rectangle(0, 0, 80, 40, 0xFFFFFF, 0.9);
    this.scoreBg.setStrokeStyle(3, 0xFFD700);
    this.scoreContainer.add(this.scoreBg);
    
    this.scoreText = this.add.text(0, 0, '0', {
      fontSize: '32px',
      fontFamily: 'Arial Black',
      fontStyle: 'bold',
      color: '#FF6B35'
    }).setOrigin(0.5);
    this.scoreContainer.add(this.scoreText);
    
    // 暂停按钮 - 设置高深度确保显示在最上层
    this.pauseButton = this.add.container(width - 40, 50);
    this.pauseButton.setDepth(100);
    const pauseBg = this.add.circle(0, 0, 20, 0x95a5a6);
    pauseBg.setInteractive({ useHandCursor: true });
    this.pauseButton.add(pauseBg);
    
    const pauseIcon = this.add.text(0, 0, '⏸️', {
      fontSize: '18px'
    }).setOrigin(0.5);
    this.pauseButton.add(pauseIcon);
    
    pauseBg.on('pointerdown', () => {
      audioManager.playClick();
      this.togglePause();
    });
  }
  
  createParticleSystem() {
    // 创建粒子发射器
    this.particles = this.add.particles(0, 0, 'particle', {
      speed: { min: 50, max: 150 },
      angle: { min: 0, max: 360 },
      scale: { start: 0.5, end: 0 },
      alpha: { start: 1, end: 0 },
      lifespan: 600,
      gravityY: 300,
      emitting: false
    });
  }
  
  showStartPrompt(width, height) {
    this.startPrompt = this.add.container(width / 2, height * 0.3);
    
    const text = this.add.text(0, 0, '点击屏幕或按空格键开始', {
      fontSize: '20px',
      fontFamily: 'Arial',
      color: '#FFFFFF',
      stroke: '#000000',
      strokeThickness: 3
    }).setOrigin(0.5);
    this.startPrompt.add(text);
    
    // 闪烁动画
    this.tweens.add({
      targets: text,
      alpha: 0.3,
      duration: 500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }
  
  setupInput() {
    // 触摸/点击
    this.input.on('pointerdown', (pointer) => {
      // 检查是否点击了暂停按钮
      const objects = this.input.hitTestPointer(pointer);
      if (objects.length > 0) return;
      
      if (!this.gameStarted) {
        this.startGame();
      } else if (!this.gameOver && !this.isPaused) {
        this.jump();
      }
    });
    
    // 键盘控制
    this.input.keyboard?.on('keydown-SPACE', () => {
      if (!this.gameStarted) {
        this.startGame();
      } else if (!this.gameOver && !this.isPaused) {
        this.jump();
      }
    });
    
    // P键暂停
    this.input.keyboard?.on('keydown-P', () => {
      if (this.gameStarted && !this.gameOver) {
        this.togglePause();
      }
    });
  }
  
  startGame() {
    this.gameStarted = true;
    this.startPrompt.destroy();
    
    // 播放跳跃音效
    audioManager.playJump();
    
    // 鸟开始跳跃
    this.bird.jump();
  }
  
  jump() {
    if (this.bird.active) {
      this.bird.jump();
      audioManager.playJump();
      
      // 创建跳跃粒子
      this.createJumpParticles(this.bird.x, this.bird.y);
    }
  }
  
  createJumpParticles(x, y) {
    // 简单的粒子效果
    for (let i = 0; i < 5; i++) {
      const particle = this.add.circle(x, y, 2, 0xFFFFFF, 0.8);
      const angle = Phaser.Math.Between(200, 340);
      const speed = Phaser.Math.Between(20, 50);
      
      this.tweens.add({
        targets: particle,
        x: x + Math.cos(Phaser.Math.DegToRad(angle)) * speed,
        y: y + Math.sin(Phaser.Math.DegToRad(angle)) * speed,
        alpha: 0,
        scale: 0,
        duration: 300,
        onComplete: () => particle.destroy()
      });
    }
  }
  
  createScoreParticles(x, y) {
    // 得分粒子效果
    const colors = [0xFFD700, 0xFFA500, 0xFF6347];
    
    for (let i = 0; i < 10; i++) {
      const color = Phaser.Utils.Array.GetRandom(colors);
      const particle = this.add.circle(x, y, Phaser.Math.Between(3, 6), color, 1);
      
      const angle = Phaser.Math.Between(0, 360);
      const distance = Phaser.Math.Between(50, 100);
      
      this.tweens.add({
        targets: particle,
        x: x + Math.cos(Phaser.Math.DegToRad(angle)) * distance,
        y: y + Math.sin(Phaser.Math.DegToRad(angle)) * distance,
        alpha: 0,
        scale: 0,
        duration: 800,
        ease: 'Power2',
        onComplete: () => particle.destroy()
      });
    }
  }
  
  createCrashParticles(x, y) {
    // 碰撞粒子效果
    const colors = [0xF4D03F, 0xE67E22, 0xFFFFFF];
    
    for (let i = 0; i < 15; i++) {
      const color = Phaser.Utils.Array.GetRandom(colors);
      const size = Phaser.Math.Between(4, 10);
      const particle = this.add.circle(x, y, size, color, 1);
      
      const angle = Phaser.Math.Between(0, 360);
      const speed = Phaser.Math.Between(100, 300);
      
      this.tweens.add({
        targets: particle,
        x: x + Math.cos(Phaser.Math.DegToRad(angle)) * speed,
        y: y + Math.sin(Phaser.Math.DegToRad(angle)) * speed,
        alpha: 0,
        scale: 0,
        duration: 600,
        ease: 'Power2',
        onComplete: () => particle.destroy()
      });
    }
  }
  
  togglePause() {
    this.isPaused = !this.isPaused;
    
    if (this.isPaused) {
      this.physics.pause();
      this.showPauseMenu();
    } else {
      this.physics.resume();
      this.hidePauseMenu();
    }
  }
  
  showPauseMenu() {
    const { width, height } = this.scale;
    
    this.pauseOverlay = this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.7);
    
    this.pauseMenu = this.add.container(width / 2, height / 2);
    
    const bg = this.add.rectangle(0, 0, 200, 150, 0xFFFFFF);
    bg.setStrokeStyle(4, 0x3498db);
    this.pauseMenu.add(bg);
    
    const title = this.add.text(0, -40, '游戏暂停', {
      fontSize: '24px',
      fontFamily: 'Arial Black',
      color: '#2c3e50'
    }).setOrigin(0.5);
    this.pauseMenu.add(title);
    
    // 继续按钮
    const continueBtn = this.add.rectangle(0, 10, 120, 36, 0x27ae60);
    continueBtn.setInteractive({ useHandCursor: true });
    this.pauseMenu.add(continueBtn);
    
    const continueText = this.add.text(0, 10, '继续', {
      fontSize: '18px',
      fontFamily: 'Arial',
      color: '#FFFFFF'
    }).setOrigin(0.5);
    this.pauseMenu.add(continueText);
    
    continueBtn.on('pointerdown', () => {
      audioManager.playClick();
      this.togglePause();
    });
    
    // 返回菜单按钮
    const menuBtn = this.add.rectangle(0, 55, 120, 36, 0xe74c3c);
    menuBtn.setInteractive({ useHandCursor: true });
    this.pauseMenu.add(menuBtn);
    
    const menuText = this.add.text(0, 55, '主菜单', {
      fontSize: '18px',
      fontFamily: 'Arial',
      color: '#FFFFFF'
    }).setOrigin(0.5);
    this.pauseMenu.add(menuText);
    
    menuBtn.on('pointerdown', () => {
      audioManager.playClick();
      this.scene.start('MenuScene');
    });
  }
  
  hidePauseMenu() {
    if (this.pauseOverlay) {
      this.pauseOverlay.destroy();
      this.pauseMenu.destroy();
    }
  }
  
  update(time, delta) {
    if (!this.gameStarted || this.gameOver || this.isPaused) {
      return;
    }
    
    // 更新鸟
    this.bird.update(delta);
    
    // 更新管道
    this.pipeManager.update(delta, this.score);
    
    // 检查碰撞
    this.checkCollisions();
    
    // 更新得分
    this.updateScore();
    
    // 检查地面碰撞
    this.checkGroundCollision();
    
    // 移动云朵
    this.updateClouds(delta);
  }
  
  updateClouds(delta) {
    this.clouds.forEach(cloud => {
      cloud.x -= 10 * (delta / 1000);
      if (cloud.x < -50) {
        cloud.x = this.scale.width + 50;
      }
    });
  }
  
  checkCollisions() {
    if (!this.bird || !this.bird.active || this.gameOver) return;
    
    const birdBounds = this.bird.getBounds();
    
    // 检查管道碰撞
    const collidedPipe = this.pipeManager.checkCollision(birdBounds);
    if (collidedPipe) {
      console.log('Collision detected with pipe!');
      this.triggerGameOver();
      return;
    }
  }
  
  checkGroundCollision() {
    if (!this.bird || !this.bird.active || this.gameOver) return;
    
    const birdBounds = this.bird.getBounds();
    
    // 地面碰撞检测 - 鸟的底部碰到地面
    if (birdBounds.bottom >= this.groundRect.y - 10) {
      console.log('Ground collision! Bird Y:', this.bird.y, 'Ground Y:', this.groundRect.y);
      this.triggerGameOver();
    }
  }
  
  updateScore() {
    // 检测鸟是否通过了管道对
    this.pipeManager.checkScore(this.bird.x, () => {
      this.addScore();
    });
  }
  
  addScore() {
    this.score++;
    this.scoreText.setText(this.score.toString());
    
    // 得分动画
    this.tweens.add({
      targets: this.scoreContainer,
      scale: 1.3,
      duration: 100,
      yoyo: true
    });
    
    // 播放得分音效
    audioManager.playScore();
    
    // 创建得分粒子
    this.createScoreParticles(this.scoreContainer.x, this.scoreContainer.y);
  }
  
  triggerGameOver() {
    // 防止重复触发
    if (this.gameOver) return;
    
    this.gameOver = true;
    
    // 停止鸟的运动
    if (this.bird && this.bird.active) {
      this.bird.die();
    }
    
    // 播放碰撞音效
    audioManager.playHit();
    
    // 创建碰撞粒子
    this.createCrashParticles(this.bird.x, this.bird.y);
    
    // 延迟播放游戏结束音效
    this.time.delayedCall(200, () => {
      audioManager.playGameOver();
    });
    
    // 延迟显示游戏结束画面
    this.time.delayedCall(500, () => {
      this.showGameOver();
    });
  }
  
  showGameOver() {
    // 更新最高分
    const highScore = parseInt(localStorage.getItem('flappyHighScore') || 0);
    if (this.score > highScore) {
      localStorage.setItem('flappyHighScore', this.score);
    }
    
    // 确保 GameOverScene 没有已经在运行
    const gameOverScene = this.scene.get('GameOverScene');
    if (gameOverScene && gameOverScene.scene.isActive()) {
      this.scene.stop('GameOverScene');
    }
    
    // 启动游戏结束场景
    this.scene.launch('GameOverScene', {
      score: this.score,
      highScore: Math.max(this.score, highScore),
      isNewRecord: this.score > highScore,
      theme: this.currentTheme
    });
    
    console.log('GameOver scene launched with score:', this.score);
  }
  
  restart() {
    this.scene.stop('GameOverScene');
    this.scene.restart({ theme: this.currentTheme });
  }
  
  backToMenu() {
    this.scene.stop('GameOverScene');
    this.scene.start('MenuScene');
  }
  
  shutdown() {
    // 清理资源
    if (this.pipeManager) {
      this.pipeManager.destroy();
    }
  }
}

export default GameScene;
