# 系统优化检查清单 (D:\Hermes\system_optimization_checklist.md)
# 格式: [x] = 完成, [ ] = 待做
# 每次"继续优化"时先读此文件，接着未完成的继续

## 基础架构 (一次性)
[x] Hermes config 优化 (关model_catalog/关curator备份/开session auto_prune/语言zh/关reasoning)
[x] 开机自启 13→4 个 (删百度网盘/飞书/FFWallpaper/网易邮箱/GameViewer/MiPc/Chrome自启/夸克)
[x] D盘释放 ~175GB (MobileAppEngine 131GB/The Sims4 31GB/ubuntu ISO 6.3GB/marker-env 5.1GB/AppGallery 1.5GB)
[x] 夸克浏览器卸载 (-3.8GB)

## 日常维护 (每次优化都检查)
[ ] 清理 Hermes 日志 (删 *.log.1 *.log.2 旧轮转)
[ ] 清理 Chrome 缓存 (Cache/Code Cache/Service Worker)
[ ] 清理 npm cache
[ ] 清理 Windows Temp
[ ] 清理 curator 备份目录
[ ] 清理 config.yaml 旧备份文件
[ ] 重启电脑 (释放 WSL vmmem + 内存碎片)

## 已优化的配置文件
# config.yaml 设置:
#   memory.memory_char_limit: 20000   (已从4000扩容)
#   memory.user_char_limit: 5000      (已从2000扩容)
#   session.auto_prune: true          (30天后自动清理)
#   agent.max_turns: 90
#   curator.backup_enabled: false     (已关闭)
#   curator.interval: 720h            (30天一次)