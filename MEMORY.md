# MEMORY.md - Long-Term Memory

> 迁移自本地 Hermes (2026-06-25)
> 原始路径: C:\Users\gyn\AppData\Local\hermes\memories\MEMORY.md

## 用户核心画像

→ 详见 USER.md（职业背景/偏好）
→ 详见 SOUL.md（执行铁律/风格）

## Excel修正铁律

- B列=MRPC(MRP Controller) 非PG组
- Forecast数据写在Forecast列 非Actual列
- ICE-CUBE=BSC非B2C
- DL MINI系列4个SKU共享MRPC S51，合并1行
- 年度total公式跳过Forecast列
- B2C total行在B2C产品区上方汇总
- 用户极度注重精确性，先确认再改

## Wilo产品知识

### B2C产品库（三口径）
- **增压PG05:** Reno-20/25/30, HiMulti Mini/WiFi/Plus/2-42, HiMulti Mix, iCOR Pro 4-46/4-65, Actun 5款
- **循环PG01:** MGC-15, Magic Cube mini/Pro
- **污水PG07:** CX1, SANI-XS
- **RPS PG21:** RPS104/305/308

### 定价体系
- USP=终端用户价(含税) / DBP=经销商提货价=标价×总监折扣系数(含税) / MFC=出厂成本(不含税)
- SD_GM=1-(MFC×1.13)/DBP
- 总监折扣系数: PG01/05=0.405, PG02/14=0.595, PG03/04/06/08/09/10/13=0.383, PG07=0.567, PG15=0.546, PG20=0.255, PG21=0.315

### 竞品格局
- 中国排污泵335亿市场: 国际25-30% / 国产45-50%(凯泉12-14%/新界10-12%) / 长尾25%
- 威乐BSC约12%, B2C狭义14-16%
- 主要竞品: 格兰富/新界/利欧/凯泉/索夫/凌霄

### Wilo配色
- Green #009B84 (Pantone334)
- Black #1A1A1A, Grey #787878, Silver #8A8D8F

### 热水循环工程要点
- K值: 有保温3.0 / 无保温6.0
- 管径按GB50015流速0.8m/s
- 管道长度=用水点×平均长度(普通4.5m/大平层9m/别墅14m/点)
- 供水60%+回水40%
- 热损耗公式: Q=K×π×D×L×ΔT
- 扬程: 普通5-6m / 大平层6-8m / 别墅8-10m

## 文件管理

- 工作区: /home/work/.openclaw/workspace/
- 迁移文件: projects/wilo/ (Wilo相关) / projects/personal/ (个人分析)
- 帮用户整理文件后必须在MEMORY.md记录: 整理了什么、移到哪里、分类逻辑

## 数据源

- 英文: GMInsights/QYResearch/6wResearch
- 国内: 先看是否有反爬措施，寻找反爬手段或者skill，没有办法再想其他办法
- 数据标注格式: 来源(YYYY.MM.DD)
- 网页抓取降级链: ①markdown.new ②defuddle.md ③r.jina.ai免费端

## UI/UX偏好

- 图标+卡片式视觉 ＞ 序号列表
- 界面不预设数据
- 利润链用漏斗/流程图
- 渠道成本参数默认收起
- 深色模式优先 (#1C1C1E背景, #FFFFFF文字)
- 不改模板页眉页脚Logo
- 不用emoji当icon，用实物产品图
- 设计风格紧随IOS设计风格

## 2C产品文案铁律

→ 详见 SOUL.md（与执行铁律统一管理）
- 不问用户专业/难以回答的问题，用场景化选择替代参数输入

## 重要系统配置

- 选型工具部署: Cloudflare Pages (wilo-selector.pages.dev)
- Elasticsearch: 端口9200, anysearch-cluster

## 迁移说明

- 原始系统: Windows Hermes CLI + Desktop + WebUI (GLM-5.2)
- 迁移日期: 2026-06-25 → OpenClaw (MiMo v2.5-pro)
- p3.zip 损坏需重新传输（2026-06-26 确认）
