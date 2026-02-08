# 🎮 Flappy Bird - Vite + Phaser 3

一款使用 Vite 和 Phaser 3 开发的 Flappy Bird 游戏，支持响应式设计，可在 PC、安卓和 iOS 多平台流畅运行。

> A Flappy Bird game developed with Vite and Phaser 3, featuring responsive design and smooth gameplay on PC, Android, and iOS platforms.

---

## 📸 游戏预览 / Game Preview

### 中文截图 / Chinese Screenshot
![游戏截图-中文](./docs/screenshot-cn.png)
*中文界面预览 / Chinese Interface Preview*

### 英文截图 / English Screenshot
![游戏截图-英文](./docs/screenshot-en.png)
*英文界面预览 / English Interface Preview*

---

## ✨ 特性 / Features

### 🎯 核心功能 / Core Features
- **纯代码绘制 / Code-only Rendering**：无需外部图片资源，所有图形使用 Canvas API 绘制
  - No external image resources required, all graphics drawn using Canvas API
- **响应式设计 / Responsive Design**：自适应各种屏幕尺寸和比例
  - Adaptive to various screen sizes and aspect ratios
- **跨平台支持 / Cross-platform**：完美支持 PC（键盘/鼠标）、安卓和 iOS（触摸）
  - Full support for PC (keyboard/mouse), Android and iOS (touch)
- **流畅 60fps / Smooth 60fps**：优化的游戏循环和渲染性能
  - Optimized game loop and rendering performance

### 🎮 游戏机制 / Game Mechanics
- **重力系统 / Gravity System**：真实的物理跳跃和下落
  - Realistic physics for jumping and falling
- **随机管道 / Random Pipes**：每次游戏都是不同的挑战
  - Different challenges every game
- **难度递增 / Progressive Difficulty**：每得 5 分增加速度和减小管道间隙
  - Speed increases and pipe gaps decrease every 5 points
- **分数系统 / Score System**：实时显示当前分数和最高分
  - Real-time display of current and high scores

### 🎨 视觉效果 / Visual Effects
- **主题切换 / Theme Switching**：日间/夜间模式（可手动切换或自动切换）
  - Day/Night mode (manual or automatic switching)
- **粒子特效 / Particle Effects**：跳跃轨迹、得分庆祝、碰撞爆炸效果
  - Jump trails, score celebrations, collision explosions
- **动画系统 / Animation System**：鸟翅膀扇动、眨眼、云朵飘动
  - Bird wing flapping, blinking, cloud drifting
- **平滑过渡 / Smooth Transitions**：场景切换和 UI 动画
  - Scene transitions and UI animations

### 🔊 音效系统 / Audio System
- **Web Audio API**：原生生成的音效
  - Natively generated sound effects
- **多种音效 / Multiple Sound Effects**：跳跃、得分、碰撞、按钮点击
  - Jump, score, collision, button click sounds
- **音量控制 / Volume Control**：可静音或调节音量
  - Mute or adjust volume

### 🏆 排行榜 / Leaderboard
- **本地存储 / Local Storage**：使用 LocalStorage 保存最高分
  - Saves high scores using LocalStorage
- **新纪录提示 / New Record Alert**：打破纪录时的特殊庆祝效果
  - Special celebration effects when breaking records

### 📱 移动端优化 / Mobile Optimization
- **触摸优化 / Touch Optimization**：防止误触和页面滚动
  - Prevents accidental touches and page scrolling
- **视口适配 / Viewport Adaptation**：正确处理刘海屏和安全区域
  - Properly handles notch screens and safe areas
- **方向锁定 / Orientation Support**：支持横竖屏切换
  - Supports portrait and landscape switching
- **性能优化 / Performance Optimization**：防止双击缩放、触摸延迟
  - Prevents double-tap zoom, touch delays

---

## 🚀 快速开始 / Quick Start

### 安装依赖 / Install Dependencies
```bash
cd flappy-bird-game
npm install
```

### 开发模式 / Development Mode
```bash
npm run dev
```
游戏将在 `http://localhost:3000` 启动

Game will start at `http://localhost:3000`

### 生产构建 / Production Build
```bash
npm run build
```
构建文件将输出到 `dist` 目录

Build files will be output to the `dist` directory

### 预览生产版本 / Preview Production Version
```bash
npm run preview
```

---

## 🎮 操作方式 / Controls

### PC 端 / Desktop
- **空格键 / Space**：跳跃 / 开始游戏 / Jump / Start Game
- **鼠标点击 / Mouse Click**：跳跃 / 开始游戏 / Jump / Start Game
- **P 键 / P Key**：暂停游戏 / Pause Game
- **ESC 键 / ESC Key**：返回菜单（游戏结束界面）/ Return to Menu (Game Over screen)

### 移动端 / Mobile
- **点击屏幕 / Tap Screen**：跳跃 / 开始游戏 / Jump / Start Game
- **暂停按钮 / Pause Button**：暂停游戏 / Pause Game

### 通用 / Universal
- **主题切换按钮 / Theme Toggle**：切换日间/夜间模式 / Switch Day/Night mode
- **音效按钮 / Sound Button**：开启/关闭音效 / Toggle sound on/off

---

## 📁 项目结构 / Project Structure

```
flappy-bird-game/
├── src/                          # 源代码目录 / Source code directory
│   ├── main.js                   # 游戏入口 / Game entry point
│   │                               # 初始化Phaser、注册场景、响应式适配
│   │                               # Initialize Phaser, register scenes, responsive adaptation
│   ├── scenes/                   # 游戏场景 / Game scenes
│   │   ├── BootScene.js          # 启动场景 / Boot scene
│   │   │                               # 资源加载、初始化设置
│   │   │                               # Asset loading, initialization settings
│   │   ├── MenuScene.js          # 主菜单场景 / Menu scene
│   │   │                               # UI交互、主题切换、最高分显示
│   │   │                               # UI interactions, theme switching, high score display
│   │   ├── GameScene.js          # 核心游戏场景 / Main game scene
│   │   │                               # 游戏循环、碰撞检测、得分系统
│   │   │                               # Game loop, collision detection, scoring system
│   │   └── GameOverScene.js      # 游戏结束场景 / Game over scene
│   │                                   # 分数展示、重新开始、返回菜单
│   │                                   # Score display, restart, return to menu
│   ├── entities/                 # 游戏实体 / Game entities
│   │   ├── Bird.js               # 小鸟类 / Bird class
│   │   │                               # 物理系统、动画系统（翅膀扇动、眨眼）
│   │   │                               # Physics system, animation system (wing flapping, blinking)
│   │   └── Pipe.js               # 管道类 / Pipe class
│   │                                   # 管道生成算法、对象池管理、碰撞检测
│   │                                   # Pipe generation algorithm, object pool management, collision detection
│   ├── audio/                    # 音频管理 / Audio management
│   │   └── audioManager.js       # 音效管理器 / Audio manager
│   │                                   # Web Audio API音效生成、音量控制
│   │                                   # Web Audio API sound generation, volume control
│   └── utils/                    # 工具类 / Utilities
│       └── responsive.js         # 响应式管理器 / Responsive manager
│                                       # 屏幕适配、设备检测、窗口调整
│                                       # Screen adaptation, device detection, window resizing
├── index.html                    # HTML入口 / HTML entry point
│                                   # 视口设置、移动端适配、Canvas容器
│                                   # Viewport settings, mobile adaptation, Canvas container
├── vite.config.js               # Vite配置 / Vite configuration
│                                   # 构建配置、开发服务器设置
│                                   # Build configuration, dev server settings
├── package.json                 # 项目配置 / Project configuration
│                                   # 依赖管理、脚本命令
│                                   # Dependency management, script commands
└── README.md                    # 项目文档 / Project documentation
```

---

## 🛠 技术栈 / Tech Stack

- **Vite 7.x**：下一代前端构建工具 / Next-generation frontend build tool
- **Phaser 3.90**：强大的 HTML5 游戏框架 / Powerful HTML5 game framework
- **JavaScript ES6+**：现代 JavaScript 特性 / Modern JavaScript features
- **Web Audio API**：原生音频处理 / Native audio processing

---

## 🏗️ 架构设计 / Architecture Design

### 游戏架构图 / Game Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      index.html                         │
│                 (移动端适配/Mobile Adaptation)            │
└──────────────────────────┬──────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────┐
│                       main.js                           │
│              (Phaser初始化/Phaser Initialization)         │
│         响应式管理器/Responsive Manager                   │
└──────────────────────────┬──────────────────────────────┘
                           │
         ┌─────────────────┼─────────────────┐
         │                 │                 │
┌────────▼────────┐ ┌──────▼──────┐ ┌───────▼───────┐
│   BootScene     │ │  MenuScene  │ │  GameOverScene │
│   (启动场景)      │ │  (主菜单)    │ │  (游戏结束)     │
└─────────────────┘ └─────────────┘ └────────────────┘
                           │
                    ┌──────▼──────┐
                    │  GameScene  │
                    │  (核心游戏)  │
└───────────────────┼───────────────────┘
                    │
    ┌───────────────┼───────────────┐
    │               │               │
┌───▼────┐    ┌────▼────┐   ┌─────▼──────┐
│  Bird  │    │  Pipe   │   │   Audio    │
│ (小鸟)  │    │ (管道)   │   │   (音效)    │
└────────┘    └─────────┘   └────────────┘
```

### 核心模块说明 / Core Module Descriptions

#### 1. 小鸟系统 / Bird System (`src/entities/Bird.js`)
- **物理属性**：重力 1200, 跳跃力度 -250
  - Physics: Gravity 1200, Jump force -250
- **动画系统**：翅膀扇动、眨眼、旋转
  - Animation: Wing flapping, blinking, rotation
- **碰撞检测**：20×20 像素碰撞框
  - Collision: 20×20 pixel hitbox

#### 2. 管道系统 / Pipe System (`src/entities/Pipe.js`)
- **生成算法**：随机间隙位置、随机间隔时间
  - Generation: Random gap positions, random interval timing
- **对象池**：复用管道对象，优化性能
  - Object Pool: Reuse pipe objects for performance
- **碰撞区域**：精确计算的上下管道碰撞框
  - Collision Zones: Precisely calculated top/bottom pipe hitboxes

#### 3. 游戏循环 / Game Loop (`src/scenes/GameScene.js`)
- **update()**：每帧更新鸟位置、管道移动、碰撞检测
  - Updates bird position, pipe movement, collision detection per frame
- **得分检测**：通过管道中心时计分
  - Score detection when passing pipe center
- **难度递增**：每5分增加难度
  - Difficulty increase every 5 points

---

## 💻 代码规范 / Code Standards

### 文件命名规范 / File Naming
- 使用 PascalCase 命名类文件（如：`Bird.js`, `GameScene.js`）
  - Use PascalCase for class files (e.g., `Bird.js`, `GameScene.js`)
- 使用 camelCase 命名工具文件（如：`audioManager.js`, `responsive.js`）
  - Use camelCase for utility files (e.g., `audioManager.js`, `responsive.js`)
- 目录名使用小写（如：`scenes/`, `entities/`, `utils/`）
  - Use lowercase for directory names (e.g., `scenes/`, `entities/`, `utils/`)

### 代码风格规范 / Code Style
- **缩进**：使用 2 个空格
  - Indentation: Use 2 spaces
- **引号**：使用单引号
  - Quotes: Use single quotes
- **分号**：语句末尾使用分号
  - Semicolons: Use semicolons at end of statements
- **注释**：重要逻辑必须添加中英文双语注释
  - Comments: Important logic must have bilingual Chinese/English comments

```javascript
// 示例 / Example
class Bird extends Phaser.GameObjects.Container {
  constructor(scene, x, y) {
    super(scene, x, y);
    
    // 物理属性 / Physics properties
    this.velocity = 0;        // 当前速度 / Current velocity
    this.gravity = 1200;      // 重力加速度 / Gravity acceleration
    this.jumpForce = -250;    // 跳跃力度 / Jump force
  }
}
```

### 模块导入规范 / Import Standards
- 优先使用 ES6 模块导入
  - Prefer ES6 module imports
- 外部库导入在前，内部模块导入在后
  - External library imports first, internal module imports after
- 按字母顺序排序导入语句
  - Sort import statements alphabetically

```javascript
// 外部库 / External libraries
import Phaser from 'phaser';

// 内部模块 / Internal modules
import { Bird } from '../entities/Bird.js';
import { PipeManager } from '../entities/Pipe.js';
import { audioManager } from '../audio/audioManager.js';
```

### 常量定义规范 / Constants
- 使用 UPPER_SNAKE_CASE 命名常量
  - Use UPPER_SNAKE_CASE for constants
- 游戏参数集中在配置文件中
  - Centralize game parameters in configuration files

```javascript
// 游戏配置常量 / Game configuration constants
const GAME_CONFIG = {
  PIPE_SPEED: 120,           // 管道移动速度 / Pipe movement speed
  PIPE_GAP: 120,             // 管道间隙大小 / Pipe gap size
  GRAVITY: 1200,             // 重力 / Gravity
  JUMP_FORCE: -250,          // 跳跃力度 / Jump force
  MIN_SPAWN_INTERVAL: 1500,  // 最小生成间隔 / Min spawn interval
  MAX_SPAWN_INTERVAL: 2200,  // 最大生成间隔 / Max spawn interval
};
```

### 错误处理规范 / Error Handling
- 关键操作添加 try-catch 块
  - Add try-catch blocks for critical operations
- 使用 console.error() 输出错误信息
  - Use console.error() for error messages
- 提供用户友好的错误提示
  - Provide user-friendly error messages

```javascript
try {
  audioManager.init();
} catch (error) {
  console.error('音频初始化失败 / Audio initialization failed:', error);
  // 继续游戏，只是没有音效 / Continue game without sound
}
```

---

## 🔧 开发指南 / Development Guide

### 如何调整游戏参数 / How to Adjust Game Parameters

编辑 `src/entities/Bird.js` 和 `src/entities/Pipe.js`：

```javascript
// Bird.js - 调整小鸟物理
this.gravity = 1200;      // 重力（越大下落越快）
this.jumpForce = -250;    // 跳跃力度（绝对值越大跳得越高）

// Pipe.js - 调整管道参数
this.pipeSpeed = 120;                    // 管道移动速度
this.gapSize = 120;                      // 间隙大小（像素）
this.minSpawnInterval = 1500;            // 最小生成间隔（毫秒）
this.maxSpawnInterval = 2200;            // 最大生成间隔（毫秒）
```

### 如何添加新功能 / How to Add New Features

1. **添加新场景**：在 `src/scenes/` 创建新文件并注册到 `main.js`
2. **添加新实体**：在 `src/entities/` 创建类文件
3. **添加音效**：在 `src/audio/audioManager.js` 添加新方法

### 调试技巧 / Debugging Tips

- **开启物理调试**：在 `main.js` 中设置 `debug: true`
- **查看碰撞区域**：在 `Pipe.js` 中设置 `this.scene.game.config.physics.debug = true`
- **控制台日志**：使用 `console.log()` 输出关键变量

---

## 📱 浏览器兼容性 / Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- iOS Safari 13+
- Chrome for Android 80+

---

## 📝 更新日志 / Changelog

### v1.0.0 (2026-02-08)
- ✨ 初始版本发布 / Initial release
- 🎮 完整的 Flappy Bird 游戏机制 / Complete Flappy Bird game mechanics
- 📱 移动端全面适配 / Full mobile adaptation
- 🎨 日间/夜间主题切换 / Day/Night theme switching
- 🔊 Web Audio 音效系统 / Web Audio sound system
- 💾 LocalStorage 最高分记录 / LocalStorage high score recording

---

## 🤝 贡献指南 / Contributing

欢迎提交 Issue 和 Pull Request！

Welcome to submit Issues and Pull Requests!

### 提交规范 / Submission Standards
1. 使用英文或中文描述问题
2. 提供详细的复现步骤
3. 附上错误日志或截图

1. Describe issues in English or Chinese
2. Provide detailed reproduction steps
3. Attach error logs or screenshots

---

## 📄 许可证 / License

MIT License

Copyright (c) 2026 Suuuuulan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

<p align="center">
  使用 ❤️ 和 Phaser 3 制作
  <br>
  Made with ❤️ and Phaser 3
</p>

<p align="center">
  <a href="https://github.com/Suuuuulan/flappy-bird-game">GitHub</a> •
  <a href="https://github.com/Suuuuulan/flappy-bird-game/issues">报告问题 / Report Issue</a>
</p>
