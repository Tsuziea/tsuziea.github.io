---
title: Why debuff order matters
parent: FAQ
nav_order: 4
---
# 顺序对 Debuff 的影响
根因在于 Last breath 和 Lethality 工作方式不同

- Last breath 减少以目标的 10% *最大*防御
- Lethality 减少目标 9% *当前*防御

## 例子
以 p5 的龙为例，龙有 2500 DEF

#### Last Breath 后 Lethality
1. 2500 * 10% * 5 = 1250 
2. 1250 * (1-9%) ^ 4 = 857

#### Lethality 后 Last Breath
1. 2500 * (1-9%) ^ 4 = 1714
2. 1714 * 10% * 5 = 887