---
title: Regional rules and live hits
description: Choose a regional preset, update its lists and check which rule handled a request.
order: 14
group: updates
---

# Regional rules and live hits

## Choose the intended route

Open **Routing → Get Profile**. Bypass sends matching traffic directly. Proxy GFW sends matches through the proxy. Review the rule order before connecting.

- Bypass Iran (FDeghy)
- Bypass Russia (MetaCubeX / SagerNet)
- Bypass China (MetaCubeX)
- Proxy GFW (MetaCubeX)

## Check the result

In the rule-set manager, check dates and update or import the required `.srs` files. Offline domain suffix rules can match even before lists download. Open **Routing → Menu → Live rule hits**, visit a matching site and check the counter and outbound tag. If unchanged, check earlier rules and whether all conditions (AND) or any condition (OR) must match.
