# Wilo 选型工具 — 5大功能集成指南

## 文件结构

```
wilo-selector/
├── home.html          (首页)
├── index.html         (增压泵)
├── circulation.html   (热水循环器)
├── sewage.html        (污水提升)
├── style.css          (共用样式)
├── features.js        ← 新增：5大功能模块
└── INTEGRATION.md     ← 本文件
```

## 集成步骤

### Step 1: 上传 features.js

将 `features.js` 上传到 Cloudflare Pages 的 wilo-selector 项目根目录。

### Step 2: 每个 HTML 页面引入脚本

在每个页面的 `</body>` 前添加：

```html
<script src="features.js"></script>
```

**需要修改的页面：** home.html、index.html、circulation.html、sewage.html

### Step 3: 在 calculate() 函数中对接导出和历史

在每个页面的 `calculate()` 函数中，获得结果后调用：

```javascript
// 在 display() 调用之后添加：
WiloFeatures.exporter.capture({
  category: '增压泵',  // 或 '热水循环器' / '污水提升'
  params: {
    '户型': currentType,
    '面积': currentArea + '㎡',
    '居住人数': document.getElementById('residents').value,
    '供水场景': currentScenario
  },
  results: matched
});

WiloFeatures.history.add({
  category: '增压泵',
  params: {
    '户型': currentType,
    '面积': currentArea + '㎡',
    '居住人数': document.getElementById('residents').value
  },
  results: matched
});
```

### Step 4: 历史记录回调（可选）

如果需要"一键应用历史参数重新测算"功能，在页面中定义：

```javascript
window._wiloApplyHistory = function(entry) {
  // 恢复参数到表单
  // 然后自动调用 calculate()
  console.log('Applying history:', entry);
  // 具体实现取决于页面的表单结构
};
```

## 功能说明

### 模块1: i18n 中英文切换
- 自动在右上角注入语言切换按钮
- 所有带 `data-i18n` 属性的元素会自动翻译
- 语言选择保存在 localStorage，刷新不丢失

**给元素添加翻译：**
```html
<h1 data-i18n="home_title">Wilo 智能选型</h1>
```

### 模块2: 测算结果导出
- 测算完成后自动出现"📥 导出结果"按钮
- 点击导出 CSV 文件（UTF-8 BOM，Excel直接打开不乱码）
- 包含：导出时间、选型类别、输入参数、推荐结果

### 模块3: 计算历史记录
- 测算完成后自动保存
- 最多保留10条，先进先出
- 支持"重新测算"和"清空历史"

### 模块4: 动态安装说明书
- 根据推荐型号自动匹配说明书链接
- 在产品卡片中显示"📖 安装说明书"按钮
- 映射表可自定义（Manuals.addMapping()）

### 模块5: 用户反馈
- 在页面底部注入"💬 意见反馈"按钮
- 用户提交后保存在 localStorage
- 可通过 Feedback._getAll() 查看所有反馈

## 自定义

### 添加新的说明书映射
```javascript
WiloFeatures.manuals.addMapping('新型号关键词', 'https://...');
```

### 切换语言（程序化）
```javascript
WiloFeatures.i18n.switch('en');  // 切到英文
WiloFeatures.i18n.switch('zh');  // 切到中文
```

### 监听语言变化
```javascript
WiloFeatures.i18n.onChange(function(lang) {
  console.log('Language changed to:', lang);
  // 更新页面特定内容
});
```
