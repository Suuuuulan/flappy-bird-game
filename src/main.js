import Phaser from 'phaser';
import { ResponsiveManager } from './utils/responsive.js';
import { BootScene } from './scenes/BootScene.js';
import { MenuScene } from './scenes/MenuScene.js';
import { GameScene } from './scenes/GameScene.js';
import { GameOverScene } from './scenes/GameOverScene.js';

// 初始化响应式管理器
const responsiveManager = new ResponsiveManager();

// 获取初始游戏尺寸
const dimensions = responsiveManager.calculateDimensions();

// 获取设备像素比
const devicePixelRatio = window.devicePixelRatio || 1;

// Phaser 游戏配置
const config = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: dimensions.width,
  height: dimensions.height,
  backgroundColor: '#000000',
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: dimensions.width,
    height: dimensions.height,
    resolution: devicePixelRatio  // 关键：设置分辨率为设备像素比
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scene: [BootScene, MenuScene, GameScene, GameOverScene],
  pixelArt: false,
  antialias: true,
  roundPixels: true,  // 改为 true 以避免子像素渲染问题
  fps: {
    target: 60,
    forceSetTimeOut: false
  },
  render: {
    pixelArt: false,
    antialias: true
  }
};

// 创建游戏实例
const game = new Phaser.Game(config);

// 响应窗口大小变化
responsiveManager.onResize((newDimensions) => {
  // 更新游戏尺寸
  game.scale.resize(newDimensions.width, newDimensions.height);
  
  // 更新分辨率（设备旋转或缩放时可能需要）
  if (game.scale.resolution !== newDimensions.devicePixelRatio) {
    game.scale.resolution = newDimensions.devicePixelRatio;
  }
  
  // 触发场景中的 resize 事件
  const activeScenes = game.scene.getScenes(true);
  activeScenes.forEach(scene => {
    if (scene.events) {
      scene.events.emit('resize', newDimensions);
    }
  });
  
  console.log('🔄 Resized to:', newDimensions.width, 'x', newDimensions.height, 'DPR:', newDimensions.devicePixelRatio);
});

// 防止移动端的默认触摸行为
document.addEventListener('touchstart', (e) => {
  if (e.target.tagName === 'CANVAS') {
    e.preventDefault();
  }
}, { passive: false });

document.addEventListener('touchmove', (e) => {
  if (e.target.tagName === 'CANVAS') {
    e.preventDefault();
  }
}, { passive: false });

// 处理移动端方向变化
window.addEventListener('orientationchange', () => {
  // 延迟以确保新的尺寸已应用
  setTimeout(() => {
    const newDimensions = responsiveManager.calculateDimensions();
    game.scale.resize(newDimensions.width, newDimensions.height);
    // 更新分辨率
    if (game.scale.resolution !== newDimensions.devicePixelRatio) {
      game.scale.resolution = newDimensions.devicePixelRatio;
    }
    console.log('🔄 Orientation changed, new size:', newDimensions.width, 'x', newDimensions.height);
  }, 300);
});

// 防止页面滚动
window.addEventListener('scroll', (e) => {
  e.preventDefault();
  window.scrollTo(0, 0);
});

// 防止双击缩放
document.addEventListener('dblclick', (e) => {
  e.preventDefault();
}, { passive: false });

// 导出游戏实例供调试使用
window.game = game;

console.log('🎮 Flappy Bird Game Initialized!');
console.log('📱 Device Type:', dimensions.deviceType);
console.log('📐 Screen Size:', dimensions.width, 'x', dimensions.height);
console.log('🔍 Device Pixel Ratio:', devicePixelRatio, '(Canvas 内部分辨率:', dimensions.width * devicePixelRatio, 'x', dimensions.height * devicePixelRatio, ')');
