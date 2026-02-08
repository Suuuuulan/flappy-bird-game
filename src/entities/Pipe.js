// Pipe 实体类 - 纯代码绘制的管道
export class Pipe extends Phaser.GameObjects.Container {
  constructor(scene, x, gapY, isTop, gapSize, groundY, color = 0x73BF2E) {
    super(scene, x, isTop ? 0 : groundY);
    
    this.scene = scene;
    this.isTop = isTop;
    this.pipeColor = color;
    this.darkColor = this.darkenColor(color, 0.8);
    this.pipeWidth = 52;
    this.gapY = gapY;  // 间隙中心 Y 坐标
    this.gapSize = gapSize;  // 间隙大小
    this.groundY = groundY;  // 地面 Y 坐标
    
    this.createPipe();
    scene.add.existing(this);
  }
  
  createPipe() {
    // 计算管道的位置和大小
    // 间隙范围: [gapY - gapSize/2, gapY + gapSize/2]
    const gapTop = this.gapY - this.gapSize / 2;
    const gapBottom = this.gapY + this.gapSize / 2;
    
    let pipeHeight, pipeY;
    
    if (this.isTop) {
      // 上管道：从屏幕顶部(0)到间隙顶部(gapTop)
      pipeHeight = gapTop;
      pipeY = pipeHeight / 2;  // 管道的中心位置（相对于容器）
      
      // 管道头部在间隙顶部
      this.capY = gapTop - 13;  // 13是管道头部高度的一半
    } else {
      // 下管道：从间隙底部(gapBottom)到地面(groundY)
      pipeHeight = this.groundY - gapBottom;
      pipeY = -pipeHeight / 2;  // 管道的中心位置（相对于容器，向下为负）
      
      // 管道头部在间隙底部
      this.capY = -(this.groundY - gapBottom) + 13;
    }
    
    this.pipeHeight = pipeHeight;
    
    // 管道主体
    this.pipeBody = this.scene.add.rectangle(
      0, 
      pipeY, 
      this.pipeWidth, 
      pipeHeight, 
      this.pipeColor
    );
    
    // 管道边框（深色）
    this.pipeBody.setStrokeStyle(2, this.darkColor);
    
    // 管道头部
    this.pipeCap = this.scene.add.rectangle(
      0,
      this.capY,
      this.pipeWidth + 4,
      26,
      this.pipeColor
    );
    this.pipeCap.setStrokeStyle(2, this.darkColor);
    
    // 添加高光效果
    this.highlight = this.scene.add.rectangle(
      -this.pipeWidth / 2 + 4,
      pipeY,
      4,
      pipeHeight,
      0xFFFFFF,
      0.2
    );
    
    // 添加阴影
    this.shadow = this.scene.add.rectangle(
      this.pipeWidth / 2 - 4,
      pipeY,
      4,
      pipeHeight,
      0x000000,
      0.2
    );
    
    // 管道头部的细节
    this.capHighlight = this.scene.add.rectangle(
      -this.pipeWidth / 2 + 4,
      this.capY,
      4,
      22,
      0xFFFFFF,
      0.3
    );
    
    this.capShadow = this.scene.add.rectangle(
      this.pipeWidth / 2 - 4,
      this.capY,
      4,
      22,
      0x000000,
      0.2
    );
    
    this.add([this.pipeBody, this.pipeCap, this.highlight, this.shadow, this.capHighlight, this.capShadow]);
    
    // 创建碰撞区域（世界坐标）
    this.updateBodyBounds();
  }
  
  // 更新碰撞区域
  updateBodyBounds() {
    const gapTop = this.gapY - this.gapSize / 2;
    const gapBottom = this.gapY + this.gapSize / 2;
    
    if (this.isTop) {
      // 上管道碰撞区域
      this.bodyBounds = new Phaser.Geom.Rectangle(
        this.x - this.pipeWidth / 2,
        0,
        this.pipeWidth,
        gapTop
      );
    } else {
      // 下管道碰撞区域
      this.bodyBounds = new Phaser.Geom.Rectangle(
        this.x - this.pipeWidth / 2,
        gapBottom,
        this.pipeWidth,
        this.groundY - gapBottom
      );
    }
    
    // 调试：更新可视化矩形
    this.updateDebugRect();
  }
  
  // 调试：创建或更新可视化碰撞区域
  updateDebugRect() {
    if (!this.scene.game.config.physics.debug) return;
    
    if (!this.debugRect) {
      this.debugRect = this.scene.add.rectangle(
        this.bodyBounds.centerX,
        this.bodyBounds.centerY,
        this.bodyBounds.width,
        this.bodyBounds.height,
        this.isTop ? 0x00FF00 : 0x0000FF,
        0.3
      );
    } else {
      this.debugRect.x = this.bodyBounds.centerX;
      this.debugRect.y = this.bodyBounds.centerY;
      this.debugRect.width = this.bodyBounds.width;
      this.debugRect.height = this.bodyBounds.height;
    }
  }
  
  // 将颜色变暗
  darkenColor(color, factor) {
    const r = ((color >> 16) & 0xFF) * factor;
    const g = ((color >> 8) & 0xFF) * factor;
    const b = (color & 0xFF) * factor;
    return (Math.floor(r) << 16) | (Math.floor(g) << 8) | Math.floor(b);
  }
  
  // 更新位置并检查是否需要销毁
  update(speed) {
    this.x -= speed;
    
    // 更新碰撞区域
    this.updateBodyBounds();
    
    // 如果完全离开屏幕左侧，返回 true 表示可以回收
    return this.x < -this.pipeWidth - 50;
  }
  
  // 获取碰撞区域
  getBounds() {
    return this.bodyBounds;
  }
  
  // 检查与鸟的碰撞
  checkCollision(birdBounds) {
    // 确保管道是激活状态
    if (!this.active) return false;
    
    // 直接使用碰撞区域检测
    return Phaser.Geom.Intersects.RectangleToRectangle(
      this.bodyBounds,
      birdBounds
    );
  }
  
  destroy() {
    if (this.pipeBody) this.pipeBody.destroy();
    if (this.pipeCap) this.pipeCap.destroy();
    if (this.highlight) this.highlight.destroy();
    if (this.shadow) this.shadow.destroy();
    if (this.capHighlight) this.capHighlight.destroy();
    if (this.capShadow) this.capShadow.destroy();
    if (this.debugRect) this.debugRect.destroy();
    super.destroy();
  }
}

// 管道管理器 - 对象池管理
export class PipeManager {
  constructor(scene) {
    this.scene = scene;
    this.pipes = [];
    this.pool = [];
    this.pipeSpeed = 120;
    this.spawnTimer = 0;
    this.spawnInterval = 1800;
    this.minSpawnInterval = 1500;  // 最小生成间隔
    this.maxSpawnInterval = 2200;  // 最大生成间隔
    this.gapSize = 120;
    this.minGapSize = 90;
    this.pipeColor = 0x73BF2E;
    this.groundY = scene.scale.height - 80;  // 地面 Y 坐标
    
    // 难度递增相关
    this.difficulty = 1;
    this.scoreForNextLevel = 5;
    
    // 得分检测相关
    this.passedPipes = new Set();
    this.onScore = null;
  }
  
  update(delta, score) {
    // 更新难度
    this.updateDifficulty(score);
    
    // 生成新管道
    this.spawnTimer += delta;
    if (this.spawnTimer >= this.spawnInterval) {
      this.spawnPipePair();
      // 重置计时器并设置下一个随机间隔
      this.spawnTimer = 0;
      this.spawnInterval = Phaser.Math.Between(this.minSpawnInterval, this.maxSpawnInterval);
    }
    
    // 更新所有管道 - 使用正确的速度计算
    const moveDistance = this.pipeSpeed * (delta / 1000);
    for (let i = this.pipes.length - 1; i >= 0; i--) {
      const pipe = this.pipes[i];
      const shouldRemove = pipe.update(moveDistance);
      
      if (shouldRemove) {
        this.removePipe(pipe);
      }
    }
  }
  
  // 检查得分
  checkScore(birdX, callback) {
    this.pipes.forEach(pipe => {
      if (pipe.active && pipe.isTop) {
        // 如果鸟已经通过管道中心且管道还未被计分
        if (birdX > pipe.x && !pipe.hasScored) {
          pipe.hasScored = true;
          if (callback) callback();
        }
      }
    });
  }
  
  updateDifficulty(score) {
    // 每 5 分增加难度
    const newDifficulty = Math.floor(score / 5) + 1;
    if (newDifficulty > this.difficulty) {
      this.difficulty = newDifficulty;
      
      // 增加速度
      this.pipeSpeed = Math.min(120 + (this.difficulty - 1) * 15, 200);
      
      // 减小间隙
      this.gapSize = Math.max(
        this.minGapSize,
        120 - (this.difficulty - 1) * 6
      );
      
      // 减少间隔范围（让游戏更紧张）
      this.minSpawnInterval = Math.max(1200, 1500 - (this.difficulty - 1) * 50);
      this.maxSpawnInterval = Math.max(1600, 2200 - (this.difficulty - 1) * 100);
    }
  }
  
  spawnPipePair() {
    const gameHeight = this.scene.scale.height;
    const minPipeHeight = 60;  // 最小管道高度
    const minGapFromEdge = 50;  // 间隙距离边缘的最小距离
    
    // 计算间隙可以出现的 Y 坐标范围
    // 间隙中心必须在 [minGapFromEdge + gapSize/2, groundY - minGapFromEdge - gapSize/2] 之间
    const minGapY = minGapFromEdge + this.gapSize / 2;
    const maxGapY = this.groundY - minGapFromEdge - this.gapSize / 2;
    
    // 随机生成间隙中心位置
    const gapY = Phaser.Math.Between(minGapY, maxGapY);
    
    const gameWidth = this.scene.scale.width;
    
    // 创建上管道
    const topPipe = this.getPipeFromPool(gameWidth + 30, gapY, true);
    
    // 创建下管道
    const bottomPipe = this.getPipeFromPool(gameWidth + 30, gapY, false);
    
    this.pipes.push(topPipe, bottomPipe);
    
    console.log('Spawned pipe pair at gapY:', gapY, 'gapSize:', this.gapSize);
    
    // 返回间隙中心位置（用于得分检测）
    return { x: gameWidth + 30, y: gapY };
  }
  
  getPipeFromPool(x, gapY, isTop) {
    // 尝试从对象池获取
    let pipe = this.pool.find(p => !p.active);
    
    if (pipe) {
      // 销毁旧的管道，创建新的（因为管道尺寸变化了）
      pipe.destroy();
      const index = this.pool.indexOf(pipe);
      if (index > -1) {
        this.pool.splice(index, 1);
      }
    }
    
    // 创建新管道
    pipe = new Pipe(this.scene, x, gapY, isTop, this.gapSize, this.groundY, this.pipeColor);
    pipe.hasScored = false;
    
    return pipe;
  }
  
  removePipe(pipe) {
    const index = this.pipes.indexOf(pipe);
    if (index > -1) {
      this.pipes.splice(index, 1);
    }
    
    // 回收到对象池
    pipe.active = false;
    pipe.visible = false;
    
    if (!this.pool.includes(pipe)) {
      this.pool.push(pipe);
    }
  }
  
  checkCollision(birdBounds) {
    for (const pipe of this.pipes) {
      if (pipe.active && pipe.checkCollision(birdBounds)) {
        console.log('Collision detected! Pipe:', pipe.isTop ? 'top' : 'bottom', 
                    'Pipe X:', pipe.x, 'GapY:', pipe.gapY);
        return pipe;
      }
    }
    return null;
  }
  
  reset() {
    // 将所有管道移回对象池
    while (this.pipes.length > 0) {
      this.removePipe(this.pipes[0]);
    }
    
    this.spawnTimer = 0;
    this.difficulty = 1;
    this.pipeSpeed = 120;
    this.spawnInterval = Phaser.Math.Between(this.minSpawnInterval, this.maxSpawnInterval);
    this.gapSize = 120;
    this.passedPipes.clear();
  }
  
  destroy() {
    this.pipes.forEach(pipe => pipe.destroy());
    this.pool.forEach(pipe => pipe.destroy());
    this.pipes = [];
    this.pool = [];
  }
  
  getPipeSpeed() {
    return this.pipeSpeed;
  }
}

export default { Pipe, PipeManager };
