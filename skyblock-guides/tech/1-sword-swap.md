---
title: 切剑
parent: 技巧
nav_order: 1
---

# 切剑

切剑是利用漏洞获得高额伤害的方法之一

## 原理
### 箭射出时，箭的数据会被记录
> 此时只记录，不进行伤害计算 
{: .note }

- 使用了什么类型的箭
  - Bouncy
  - Nansorb
  - Armorshred
- 弓上有哪些附魔
  - Power
  - Overload
- 玩家的 Damage、Strength 和 Crit Damage 面板
  > 因此需要 Frozen Blaze 的高面板
  {: .note }

### 箭命中时，计算箭的伤害

- 各种加算
  - Golden Dragon, +250%
  - Skeleton Master Chestplate, +5%

- 各种乘算
  - Monster Raider, 1.3x
  - 射出箭时使用了 Nansorb,  1.075x * 箭穿过的目标数
  - 射出箭的弓有 Overload 附魔，此刻计算是否触发，触发则 1.5x
    > 为 100% 触发 Overload，需保证在穿着 Monster Raider、手持剑时拥有 200% 的 Crit Chance
    {: .note }
  - 手持的剑有 Fabled 重铸，会在此刻计算 1.0x ~ 1.15x

- 来自箭命中目标的信息
  - Defense, Magic Resistance 减伤
  - Boss 类型减伤，将伤害超过一定阈值的部分 0.1x
    > 根据社区中的说法，这里的阈值 F 层是 1m，M 层是 250k
    {: .note }
  - 目标有 Twilight Arrow Poison 标记，1.1x
  - 目标有 Ice Spray 标记，1.21x
  - 目标有 Adaptive Blade 标记，1.21x
    > 因此 Adaptive Blade 需要标记的是箭最终命中的骷髅，而不是第一个骷髅
    {: .note }
