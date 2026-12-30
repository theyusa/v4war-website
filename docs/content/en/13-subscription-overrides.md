---
title: Subscription overrides
description: Keep local TLS and DNS settings when your provider refreshes the server list.
order: 13
group: updates
---

# Subscription overrides

## Change one group

Open **Groups → Edit subscription → Subscription**. Choose the TLS Fragment setting, a uTLS fingerprint or a remote DNS resolver. Save the group and check its active override badges. These choices apply when building or testing supported sing-box and Xray profiles. The original server records stay intact.

![Subscription overrides](/screenshots/subscription-overrides.webp)

## Verify and undo

Run a URL test, refresh the subscription and repeat with the same node. If only this group fails, revert one override at a time to its inherited value. Check the subscription User-Agent separately if the provider returns an unexpected list.
