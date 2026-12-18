---
title: How to compare damage
parent: Trivia
nav_order: 2
---
# 如何对比伤害
对比伤害时，应忽略固定和不确定因素
- 宠物都是 Golden Dragon 时，加算乘区就可以忽略
- Legion 的人数不固定，可以忽略

对于部分不确定因素，如 Dot (Damage over time) 或 Overload，可以计算期望伤害

## 例子
对比 Skeleton 和 Necron 的伤害

| 属性 / 计算     | Skeleton Master | Necron    |
|-------------|-----------------|-----------|
| Strength    | 5,501.39%       | 6,416.94% |
| Crit Damage | 6,160.29%       | 5,766.43% |
| Crit Chance | 177.93%         | 174.96%   |
| Overload 期望 | 1.38965x        | 1.3748x   |
| 伤害期望        | 4,872.99×       | 5,256.02× |

`(5256.02 / 4872.99 - 1) * 100% = 7.86%`

结论：Necron 的伤害期望比 Skeleton Master 高约 **7.86%**