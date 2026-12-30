---
title: 地区规则与实时命中
description: 选择地区预设并核对实际出口。
order: 14
group: updates
---

# 地区规则与实时命中

## 选择配置

进入 **路由 → 获取配置**。Bypass 让匹配流量直连，Proxy GFW 让匹配流量经过代理。连接前检查规则顺序。

- Bypass Iran (FDeghy)
- Bypass Russia (MetaCubeX / SagerNet)
- Bypass China (MetaCubeX)
- Proxy GFW (MetaCubeX)

## 验证结果

在规则集管理器检查日期，更新或导入 `.srs` 文件。离线域名后缀规则在列表下载前也能生效。打开 **路由 → 菜单 → 实时规则命中**，访问目标网站，查看计数和出站标签。没有变化时检查前置规则及 AND/OR 条件。
