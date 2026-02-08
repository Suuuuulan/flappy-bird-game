// Bird 实体类 - 纯代码绘制的小鸟
export class Bird extends Phaser.GameObjects.Container {
  constructor(scene, x, y) {
    super(scene, x, y);
    
    this.scene = scene;
    this.baseY = y;
    
    // 物理属性
    this.velocity = 0;
    this.gravity = 1200;
    this.jumpForce = -250;
    this.rotation = 0;
    this.maxRotation = 0.8;
    
    // 动画属性
    this.wingOffset = 0;
    this.wingSpeed = 0.15;
    this.blinkTimer = 0;
    this.isBlinking = false;
    
    // 创建鸟的身体部件
    this.createBirdParts();
    
    // 添加到场景
    scene.add.existing(this);
    
    // 启用物理
    scene.physics.add.existing(this);
    this.body.setCollideWorldBounds(true);
    this.body.setCircle(12, -12, -12);
    this.body.allowGravity = false;
  }
  
  createBirdParts() {
    // 身体（黄色圆形）
    this.bodyCircle = this.scene.add.circle(0, 0, 12, 0xF4D03F);
    this.add(this.bodyCircle);
    
    // 眼睛外圈（白色）
    this.eyeWhite = this.scene.add.circle(5, -5, 5, 0xFFFFFF);
    this.add(this.eyeWhite);
    
    // 眼珠（黑色）
    this.eyePupil = this.scene.add.circle(6, -5, 2, 0x000000);
    this.add(this.eyePupil);
    
    // 嘴巴（橙色三角形）
    this.beak = this.scene.add.triangle(10, 2, 0, -4, 0, 4, 10, 0, 0xE67E22);
    this.add(this.beak);
    
    // 翅膀（白色椭圆）
    this.wing = this.scene.add.ellipse(-3, 3, 10, 6, 0xFFFFFF);
    this.add(this.wing);
    
    // 尾巴（橙色小三角形）
    this.tail = this.scene.add.triangle(-12, 2, 0, -3, 0, 3, 6, 0, 0xE67E22);
    this.add(this.tail);
  }
  
  update(delta) {
    // 应用重力
    this.velocity += (this.gravity * delta) / 1000;
    this.y += (this.velocity * delta) / 1000;
    
    // 根据速度旋转
    const targetRotation = Phaser.Math.Clamp(
      (this.velocity / 600) * 0.5, 
      -0.4, 
      this.maxRotation
    );
    this.rotation = Phaser.Math.Linear(this.rotation, targetRotation, 0.1);
    
    // 翅膀动画
    this.wingOffset += this.wingSpeed * (delta / 16);
    const wingY = 3 + Math.sin(this.wingOffset) * 3;
    this.wing.y = wingY;
    
    // 眨眼动画
    this.blinkTimer += delta;
    if (this.blinkTimer > 3000 && !this.isBlinking) {
      this.isBlinking = true;
      this.blinkTimer = 0;
    }
    
    if (this.isBlinking) {
      const blinkPhase = this.blinkTimer / 150;
      if (blinkPhase < 1) {
        this.eyeWhite.scaleY = Math.abs(Math.cos(blinkPhase * Math.PI));
        this.eyePupil.visible = this.eyeWhite.scaleY > 0.3;
      } else {
        this.isBlinking = false;
        this.blinkTimer = 0;
        this.eyeWhite.scaleY = 1;
        this.eyePupil.visible = true;
      }
    }
    
    // 更新物理体位置
    this.body.updateFromGameObject();
  }
  
  jump() {
    this.velocity = this.jumpForce;
    this.rotation = -0.4;
    
    // 播放跳跃动画
    this.scene.tweens.add({
      targets: this,
      scaleX: 0.8,
      scaleY: 1.2,
      duration: 100,
      yoyo: true,
      ease: 'Power1'
    });
  }
  
  reset(x, y) {
    this.x = x;
    this.y = y;
    this.baseY = y;
    this.velocity = 0;
    this.rotation = 0;
    this.visible = true;
    this.active = true;
  }
  
  die() {
    this.active = false;
    
    // 死亡动画
    this.scene.tweens.add({
      targets: this,
      rotation: Math.PI,
      duration: 500,
      ease: 'Bounce.easeOut'
    });
  }
  
  getBounds() {
    // 使用更精确的碰撞区域（身体半径12，稍微缩小避免边缘误触）
    return new Phaser.Geom.Rectangle(
      this.x - 10,
      this.y - 10,
      20,
      20
    );
  }
  
  destroy() {
    this.bodyCircle.destroy();
    this.eyeWhite.destroy();
    this.eyePupil.destroy();
    this.beak.destroy();
    this.wing.destroy();
    this.tail.destroy();
    super.destroy();
  }
}

export default Bird;
