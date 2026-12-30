---
title: 订阅本地覆写
description: 服务器列表刷新后保留本地 TLS 和 DNS 设置。
order: 13
group: updates
---

# 订阅本地覆写

## 设置分组

进入 **分组 → 编辑订阅 → 订阅**，选择 TLS 分片（TLS Fragment）、uTLS 指纹或远程 DNS。保存并检查分组卡片的标记。设置会在生成或测试兼容的 sing-box 和 Xray 配置时生效，原始节点记录保持不变。

![订阅本地覆写](/screenshots/subscription-overrides.webp)

## 验证与撤销

对同一节点执行 URL 测试，刷新订阅后重复测试。若只有该组失败，逐项恢复默认值。若返回的节点列表有误，另行检查订阅的 User-Agent。
