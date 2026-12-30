---
title: WARP endpoints and export
description: Pick an endpoint from the profile editor and save a portable WireGuard configuration.
order: 15
group: updates
---

# WARP endpoints and export

## Pick and test

Edit a WireGuard / AmneziaWG, MASQUE or MASQUE Client profile. Note its current endpoint, open **WARP Endpoint Finder** and select a result. Save, reconnect and test the profile on the same network. Restore the previous endpoint if the connection fails.

## Export a configuration

For WireGuard or AmneziaWG, choose `.conf` export in the profile actions. Check the DNS entry before importing elsewhere. The exporter can use Google DNS when DNS is missing. Keep the file private because it contains key material.
