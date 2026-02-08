import { audioManager } from '../audio/audioManager.js';

// 游戏结束场景
export class GameOverScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameOverScene' });
  }
  
  init(data) {
    this.score = data.score || 0;
    this.highScore = data.highScore || 0;
    this.isNewRecord = data.isNewRecord || false;
    this.theme = data.theme || 'day';
  }
  
  create() {
    const { width, height } = this.scale;
    
    // 创建遮罩
    this.overlay = this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.6);
    
    // 创建分数面板
    this.createScorePanel(width, height);
    
    // 创建按钮
    this.createButtons(width, height);
    
    // 如果有新纪录，显示庆祝效果
    if (this.isNewRecord) {
      this.showNewRecordEffect(width, height);
    }
    
    // 输入监听
    this.setupInput();
  }
  
  createScorePanel(width, height) {
    const panelY = height * 0.4;
    
    this.panel = this.add.container(width / 2, panelY);
    
    // 面板背景
    const bg = this.add.rectangle(0, 0, 240, 180, 0xFFFFFF);
    bg.setStrokeStyle(4, 0xFFD700);
    this.panel.add(bg);
    
    // 标题
    const title = this.add.text(0, -65, 'GAME OVER', {
      fontSize: '28px',
      fontFamily: 'Arial Black, Arial, sans-serif',
      fontStyle: 'bold',
      color: '#E74C3C',
      stroke: '#000000',
      strokeThickness: 3
    }).setOrigin(0.5);
    this.panel.add(title);
    
    // 本次得分
    const scoreLabel = this.add.text(-60, -25, '得分', {
      fontSize: '14px',
      fontFamily: 'Arial',
      color: '#7f8c8d'
    }).setOrigin(0.5);
    this.panel.add(scoreLabel);
    
    const scoreValue = this.add.text(-60, 0, this.score.toString(), {
      fontSize: '36px',
      fontFamily: 'Arial Black',
      fontStyle: 'bold',
      color: '#FF6B35'
    }).setOrigin(0.5);
    this.panel.add(scoreValue);
    
    // 最高分
    const highLabel = this.add.text(60, -25, '最高分', {
      fontSize: '14px',
      fontFamily: 'Arial',
      color: '#7f8c8d'
    }).setOrigin(0.5);
    this.panel.add(highLabel);
    
    const highValue = this.add.text(60, 0, this.highScore.toString(), {
      fontSize: '36px',
      fontFamily: 'Arial Black',
      fontStyle: 'bold',
      color: '#27ae60'
    }).setOrigin(0.5);
    this.panel.add(highValue);
    
    // 新纪录标签
    if (this.isNewRecord) {
      const newRecord = this.add.text(0, 35, '★ 新纪录! ★', {
        fontSize: '16px',
        fontFamily: 'Arial Black',
        color: '#FFD700',
        stroke: '#e67e22',
        strokeThickness: 2
      }).setOrigin(0.5);
      this.panel.add(newRecord);
    }
    
    // 评价文字
    const evaluation = this.getEvaluation(this.score);
    const evalText = this.add.text(0, this.isNewRecord ? 60 : 45, evaluation, {
      fontSize: '14px',
      fontFamily: 'Arial',
      fontStyle: 'italic',
      color: '#3498db'
    }).setOrigin(0.5);
    this.panel.add(evalText);
    
    // 入场动画
    this.panel.setScale(0);
    this.tweens.add({
      targets: this.panel,
      scale: 1,
      duration: 400,
      ease: 'Back.easeOut'
    });
  }
  
  getEvaluation(score) {
    if (score === 0) return '再试一次吧！';
    if (score < 5) return '不错，继续加油！';
    if (score < 10) return '很好，保持节奏！';
    if (score < 20) return '太棒了！你是高手！';
    if (score < 50) return '令人惊叹的技术！';
    return '你是传奇！不可思议！';
  }
  
  createButtons(width, height) {
    const buttonY = height * 0.7;
    
    this.buttonContainer = this.add.container(width / 2, buttonY);
    
    // 重玩按钮
    this.restartButton = this.createButton(-70, 0, '0x27ae60', '🔄', '重玩');
    this.buttonContainer.add(this.restartButton);
    
    // 菜单按钮
    this.menuButton = this.createButton(70, 0, '0xe74c3c', '🏠', '菜单');
    this.buttonContainer.add(this.menuButton);
    
    // 按钮入场动画
    this.buttonContainer.setAlpha(0);
    this.tweens.add({
      targets: this.buttonContainer,
      alpha: 1,
      duration: 300,
      delay: 200
    });
  }
  
  createButton(x, y, color, icon, text) {
    const container = this.add.container(x, y);
    
    // 按钮背景
    const bg = this.add.rectangle(0, 0, 100, 44, parseInt(color));
    bg.setStrokeStyle(3, this.darkenColor(parseInt(color), 0.7));
    bg.setInteractive({ useHandCursor: true });
    container.add(bg);
    
    // 图标
    const iconText = this.add.text(-25, 0, icon, {
      fontSize: '20px'
    }).setOrigin(0.5);
    container.add(iconText);
    
    // 文字
    const label = this.add.text(15, 0, text, {
      fontSize: '16px',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      color: '#FFFFFF'
    }).setOrigin(0.5);
    container.add(label);
    
    // 交互效果
    bg.on('pointerdown', () => {
      audioManager.playClick();
      if (text === '重玩') {
        this.restartGame();
      } else {
        this.backToMenu();
      }
    });
    
    bg.on('pointerover', () => {
      bg.setFillStyle(this.lightenColor(parseInt(color), 1.1));
      container.setScale(1.05);
    });
    
    bg.on('pointerout', () => {
      bg.setFillStyle(parseInt(color));
      container.setScale(1);
    });
    
    return container;
  }
  
  darkenColor(color, factor) {
    const r = ((color >> 16) & 0xFF) * factor;
    const g = ((color >> 8) & 0xFF) * factor;
    const b = (color & 0xFF) * factor;
    return (Math.floor(r) << 16) | (Math.floor(g) << 8) | Math.floor(b);
  }
  
  lightenColor(color, factor) {
    const r = Math.min(255, ((color >> 16) & 0xFF) * factor);
    const g = Math.min(255, ((color >> 8) & 0xFF) * factor);
    const b = Math.min(255, (color & 0xFF) * factor);
    return (Math.floor(r) << 16) | (Math.floor(g) << 8) | Math.floor(b);
  }
  
  showNewRecordEffect(width, height) {
    // 创建庆祝粒子
    for (let i = 0; i < 30; i++) {
      this.time.delayedCall(i * 50, () => {
        const x = Phaser.Math.Between(0, width);
        const y = Phaser.Math.Between(0, height);
        const colors = [0xFFD700, 0xFFA500, 0xFF6347, 0x9B59B6];
        const color = Phaser.Utils.Array.GetRandom(colors);
        
        const particle = this.add.circle(x, y, Phaser.Math.Between(4, 8), color, 1);
        
        this.tweens.add({
          targets: particle,
          y: y - 200,
          alpha: 0,
          scale: 0,
          duration: 1000,
          onComplete: () => particle.destroy()
        });
      });
    }
    
    // 闪烁效果
    const flash = this.add.rectangle(width / 2, height / 2, width, height, 0xFFD700, 0.5);
    this.tweens.add({
      targets: flash,
      alpha: 0,
      duration: 500,
      onComplete: () => flash.destroy()
    });
  }
  
  setupInput() {
    // 空格键重玩
    this.input.keyboard?.on('keydown-SPACE', () => {
      this.restartGame();
    });
    
    // ESC键返回菜单
    this.input.keyboard?.on('keydown-ESC', () => {
      this.backToMenu();
    });
  }
  
  restartGame() {
    // 淡出效果
    this.tweens.add({
      targets: [this.panel, this.buttonContainer, this.overlay],
      alpha: 0,
      duration: 200,
      onComplete: () => {
        const gameScene = this.scene.get('GameScene');
        if (gameScene) {
          gameScene.restart();
        }
      }
    });
  }
  
  backToMenu() {
    this.tweens.add({
      targets: [this.panel, this.buttonContainer, this.overlay],
      alpha: 0,
      duration: 200,
      onComplete: () => {
        const gameScene = this.scene.get('GameScene');
        if (gameScene) {
          gameScene.backToMenu();
        }
      }
    });
  }
}

export default GameOverScene;
