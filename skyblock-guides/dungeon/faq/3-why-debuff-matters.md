---
title: 为什么 Debuff 很重要
parent: 常见问题
nav_order: 3
---

# 为什么 Debuff 很重要

以 P5 的龙为例，龙有 1b HP、2500 DEF，Boss 减伤机制视为 10x，假设玩家 A 在 Clear 时使用 Duplex，最高打出 1b 伤害

根据 Wiki 上的公式：
- 无 Debuff 时<br>
  EHP = `1b * (1 + 2.5k / 100) * 10 = 260b`
  > 需 260 箭
  {: .note }
- \+ Last Breath<br>
  DEF = `2500 * 50% = 1250`<br>
  EHP = `1b * (1 + 1250 / 100) * 10 = 135b`
  > 需 135<br>
  {: .note }
    将 Last Breath 换算成伤害，相当于 25b / Hit
- \+ Lethality<br>
  DEF = `1250 * (1-9%) ^ 4 = 857`<br>
  EHP = `1b * (1 + 857 / 100) * 10 = 85.7b`
  > 需 86 箭<br>
  {: .note }
    将 Lethality 换算成伤害，相当于 12.35b / Hit
- \+ Armorshred Arrow<br>
  DEF = `857 * 0.95 = 814`<br>
  EHP = `1b * (1 + 814 / 100) * 10 = 81.4b`
  > 需 82 箭
  {: .note }

注意：
1. 不一定每根箭都触发 Mega Crit；Duplex 的额外箭也只有前一根箭 20% 的伤害，所以实际需要更多箭
2. 如果 Debuff 太慢，A 的叠箭会被吞掉，导致龙死得更慢
