# 抽奖球体转动效果优化

## 🎯 优化目标

让抽奖球体的转动更加流畅，并在不抽奖时保持缓慢匀速转动，提升用户体验。

## ✨ 主要改进

### 1. 转动速度优化
- **抽奖时**: 快速流畅转动，速度提升至 `0.15` 弧度/帧
- **空闲时**: 缓慢匀速转动，速度设置为 `0.008` 弧度/帧
- **场景切换**: 平滑过渡，避免突兀的转动变化

### 2. 动画缓动优化
- **位置动画**: 使用 `TWEEN.Easing.Cubic.Out` 缓动函数
- **旋转动画**: 使用 `TWEEN.Easing.Quartic.Out` 缓动函数
- **场景切换**: 使用 `TWEEN.Easing.Cubic.Out` 缓动函数

### 3. 抽奖转动增强
- **转动圈数**: 从8圈增加到12圈，让抽奖更刺激
- **转动时间**: 使用配置的 `ROTATE_TIME` 参数
- **实时渲染**: 抽奖过程中持续渲染，确保流畅性

## 🔧 配置参数

### 转动效果配置
```javascript
const rotationConfig = {
  // 抽奖时的转动速度
  lotterySpeed: 0.15,
  // 空闲时的转动速度
  idleSpeed: 0.008,
  // 抽奖转动圈数
  lotteryTurns: 12,
  // 场景切换动画时长
  sceneTransitionDuration: 2000,
  // 卡片动画随机延迟
  cardAnimationDelay: 500
};
```

### 参数说明
- **lotterySpeed**: 抽奖时的快速转动速度
- **idleSpeed**: 空闲时的缓慢转动速度
- **lotteryTurns**: 抽奖时的转动圈数
- **sceneTransitionDuration**: 场景切换动画时长（毫秒）
- **cardAnimationDelay**: 卡片动画的随机延迟范围（毫秒）

## 🎮 转动模式

### 1. 空闲模式（默认）
- 球体缓慢匀速转动
- 转动速度：`0.008` 弧度/帧
- 适合展示和等待状态

### 2. 抽奖模式
- 球体快速流畅转动
- 转动速度：`0.15` 弧度/帧
- 转动圈数：12圈
- 使用平滑的缓动函数

### 3. 场景切换模式
- 球体从当前位置平滑过渡到目标位置
- 动画时长：2000毫秒
- 使用立方缓动函数，确保平滑过渡

## 🚀 技术实现

### 1. 动画循环优化
```javascript
function animate() {
  if (rotate) {
    // 抽奖时的快速转动
    scene.rotation.y += mockData.rotationConfig.lotterySpeed;
  } else {
    // 不抽奖时的缓慢匀速转动
    scene.rotation.y += mockData.rotationConfig.idleSpeed;
  }
  
  requestAnimationFrame(animate);
  TWEEN.update();
  controls.update();
  render(); // 实时渲染
}
```

### 2. 抽奖转动优化
```javascript
function rotateBall() {
  return new Promise((resolve, reject) => {
    rotate = true; // 设置抽奖状态
    
    const startRotation = scene.rotation.y;
    const targetRotation = startRotation + Math.PI * mockData.rotationConfig.lotteryTurns;
    
    new TWEEN.Tween(scene.rotation)
      .to({ y: targetRotation }, ROTATE_TIME)
      .onUpdate(() => render()) // 实时渲染
      .easing(TWEEN.Easing.Quartic.Out) // 平滑缓动
      .onComplete(() => {
        rotate = false; // 恢复空闲状态
        resolve();
      })
      .start();
  });
}
```

### 3. 场景切换优化
```javascript
function transform(targets, duration) {
  TWEEN.removeAll(); // 清除之前的动画
  
  for (var i = 0; i < threeDCards.length; i++) {
    // 位置动画
    new TWEEN.Tween(object.position)
      .to(target.position, duration + Math.random() * cardAnimationDelay)
      .easing(TWEEN.Easing.Cubic.Out)
      .start();
    
    // 旋转动画
    new TWEEN.Tween(object.rotation)
      .to(target.rotation, duration + Math.random() * cardAnimationDelay)
      .easing(TWEEN.Easing.Cubic.Out)
      .start();
  }
  
  // 主动画更新
  new TWEEN.Tween(this)
    .to({}, duration * 2)
    .onUpdate(() => render())
    .start();
}
```

## 📱 用户体验提升

### 1. 视觉流畅性
- 球体转动更加平滑自然
- 抽奖过程更加刺激流畅
- 场景切换更加优雅

### 2. 交互响应性
- 抽奖按钮点击后立即响应
- 转动效果与用户操作同步
- 动画完成后的状态反馈

### 3. 性能优化
- 使用 `requestAnimationFrame` 确保60fps
- 实时渲染避免卡顿
- 智能的动画状态管理

## 🔍 调试和调优

### 1. 转动速度调整
在 `mock.js` 中修改 `rotationConfig`：
```javascript
lotterySpeed: 0.15,  // 调整抽奖转动速度
idleSpeed: 0.008,    // 调整空闲转动速度
```

### 2. 动画时长调整
```javascript
sceneTransitionDuration: 2000,  // 调整场景切换时长
cardAnimationDelay: 500,        // 调整卡片动画延迟
```

### 3. 转动圈数调整
```javascript
lotteryTurns: 12,  // 调整抽奖转动圈数
```

## 💡 使用建议

### 1. 年会/活动场景
- 保持默认配置，确保流畅性
- 抽奖时快速转动增加紧张感
- 空闲时缓慢转动保持视觉吸引力

### 2. 演示/测试场景
- 可以适当降低转动速度
- 减少转动圈数，加快抽奖节奏
- 调整动画时长，适应演示需求

### 3. 移动设备
- 转动效果已针对移动设备优化
- 支持触摸操作和手势控制
- 响应式设计适配不同屏幕

## 🎉 效果预览

优化后的转动效果包括：
- ✅ 流畅的抽奖转动
- ✅ 缓慢的空闲转动
- ✅ 平滑的场景切换
- ✅ 自然的卡片动画
- ✅ 实时的渲染更新
- ✅ 可配置的参数设置

现在你的抽奖系统拥有了更加流畅和吸引人的转动效果！
