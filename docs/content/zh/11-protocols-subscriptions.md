---
title: 协议与插件
description: 确认导入节点所使用的核心。
order: 11
group: routing-protocols
---

# 协议与插件

## 配置卡片

导入链接、JSON 或 Clash 配置后，核对协议、核心（sing-box、Xray 或插件）及安全类型。分组卡片可查看协议摘要。

## 外部模块

3.1.2 将 Clash 的 `type: naive` 导入为 NaiveProxy 插件节点。若提示缺少模块，请在插件页安装后再次运行 URL 测试。

![协议与插件](/screenshots/protocol-plugins.webp)

## 相关指南

- [订阅本地覆写](/docs/subscription-overrides)
- [WARP 端点与导出](/docs/warp-endpoints)

打开配置列表的显示菜单，开启安全状态与核心名称。黄色代表 Xray，蓝色代表 sing-box，绿色显示安全类型。

![Xray · sing-box · TLS](/screenshots/profiles-list.webp)
