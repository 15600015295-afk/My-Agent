# 技能调用逻辑参考

> 最后更新: 2026-06-26

## 一、按场景速查

### 📊 数据处理 / Excel

| 场景 | 技能 | 调用方式 |
|------|------|----------|
| 读写Excel | **excel-xlsx** | Python `openpyxl`（保留公式/格式）或 `pandas`（纯数据分析） |
| 数据分析 | **data-analysis** | Python pandas + 分析方法论，先明确"什么决策需要这个数据" |
| A股/金融数据 | **akshare** | `import akshare as ak`，免费无key，需 `time.sleep(1)` 防限流 |

**excel-xlsx 核心规则：**
- 分析用 pandas，保留公式/格式用 openpyxl
- 写公式到单元格而非硬编码计算结果
- 长数字（手机号/ID）存为文本防截断
- 交付前必须重算验证，零 #REF!/#DIV/0!
- 大文件用流式读取，别全量加载

**data-analysis 核心规则：**
- 先问"这个分析支持什么决策"
- 锁定指标定义（分子/分母/时间窗口/筛选条件）
- 结论带不确定性量化（"12-18%提升"而非"15%提升"）
- 效果量 ≠ 统计显著性

### 🎨 设计 / 前端

| 场景 | 技能 | 调用方式 |
|------|------|----------|
| 做网页/组件 | **frontend-design** | 先收集设计上下文（受众/场景/品牌调性），再动手 |
| 设计评审 | **critique** | 10维度评估：AI味检测→视觉层级→信息架构→情感共鸣 |
| 布局优化 | **arrange** | 间距系统→视觉节奏→网格→层级 |
| 精简设计 | **distill** | 删繁就简，保留核心20%产出80%价值 |
| 文案优化 | **clarify** | 错误提示/表单标签/按钮文案/空状态 |
| 最终打磨 | **polish** | 像素对齐→状态完整性→动效→响应式→性能 |
| 质量审计 | **audit** | 无障碍/性能/主题/响应式/反模式，生成报告 |

**frontend-design 核心规则：**
- 必须先确认设计上下文，不能猜
- 禁用AI味：cyan-on-dark、渐变文字、玻璃态、英雄指标卡片
- 不用 Inter/Roboto/Arial
- 不用纯黑 #000 / 纯白 #fff
- 不把所有东西都塞卡片里

### 📄 文档

| 场景 | 技能 | 调用方式 |
|------|------|----------|
| Word文档 | **word-docx** | `python-docx`，保留样式/编号/修订/表格 |
| PPT生成 | **wps-ppt-generator** | 7阶段流水线：意图→大纲→设计→逐页生成→转PPTX |
| 内容提取 | **extract** | 从页面/文档提取结构化数据 |
| 信息提炼 | **distill** | 压缩信息密度，保留核心 |
| 文案润色 | **polish** | 语法/一致性/格式最终检查 |

**PPT生成流水线：**
```
Stage 1: 意图分析 → XML
Stage 2: 内容大纲 → XML（逐页）
Stage 3: 设计规范 → XML（配色/字体）
Stage 4-6: 逐页: 蓝图 → HTML → 自检修复
Stage 7: HTML转PPTX（Playwright截图→拼装）
```

**PPT硬约束：**
- 画布 1280×720 固定
- 字体只用：宋体/黑体/微软雅黑/楷体/仿宋等
- 禁止CSS动画/Google Fonts
- 图表只用ECharts
- 不用emoji，用FontAwesome

### 🖼️ 多媒体

| 场景 | 技能 | 调用方式 |
|------|------|----------|
| 图片识别/OCR | **mimo-omni** | `bash mimo_api.sh image <路径> "<问题>"` |
| 视频分析 | **mimo-omni** | `bash mimo_api.sh video <路径> "<问题>" --fps 1` |
| 音频转录 | **mimo-omni** | `bash mimo_api.sh audio <路径> "<问题>"` |

**mimo-omni 参数速查：**

| 场景 | fps | resolution | max-tokens |
|------|-----|------------|------------|
| 通用图片OCR | - | - | 262144 |
| 视频通用描述 | 1 | default | 65536 |
| 长视频摘要(>5min) | 0.5 | default | 262144 |
| 视频OCR/字幕 | 2 | max | 262144 |
| 教学/PPT录屏 | 0.5 | max | 262144 |

**限制：** 本地文件base64最大10MB，大文件用URL

### 🔧 代码 / 开发

| 场景 | 技能 | 调用方式 |
|------|------|----------|
| 生成代码 | **code-generator** | `bash scripts/codegen.sh <command> "<描述>"` |
| GitHub操作 | **github** | gh CLI / API |
| 浏览器自动化 | **openclaw-agent-browser** | Playwright 操控浏览器 |

---

## 二、调用原则

### 技能选择优先级
1. **精确匹配** > 通用能力（Excel任务用excel-xlsx，不用通用coding）
2. **先读SKILL.md** > 直接开干（每个技能有特定约束和陷阱）
3. **组合使用**（PPT = wps-ppt-generator + frontend-design原则）

### 数据处理工作流
```
用户传文件 → 确认需求(95%理解) → 选技能 → 处理 → 写后必验 → 交付
```

### 设计工作流
```
确认上下文(受众/场景/品牌) → 设计方向 → 实现 → critique评审 → polish打磨 → 交付
```

---

## 三、文件位置

所有技能SKILL.md路径：`~/.openclaw/skills/<slug>/SKILL.md`
