---
title: 为什么 M7 需要 S+
parent: 常见问题
nav_order: 2
---

# 为什么 M7 需要 S+

- 更快地 fill RNG Meter（S+ 为 100% Score，S 为 75% Score）
- 提高 Boss 奖励箱的 Quality，增加出货概率

## 发生了什么

Loot Table 中的每个 reward 都有 Quality 和 Weight

每个 Chest 有一个总 Quality，受 Score, Boss Luck 等影响

### 开启奖励箱时
  1. 排除 Loot Table 中 Quality 高于总 Quality 的 reward
  2. 在剩余 reward 中 roll，每个物品抽中的概率是 Weight / Total Weight
  3. 抽中的物品会从 Loot Table 中移除，同时扣除相应的 Quality
  4. 重复上述步骤，直到总 Quality 用完

## 例子

对比 S 和 S+ 出货概率

在 M7，基岩箱的 Quality 是 420，Handle 和 Scroll 的 Quality 都是 380

想在 2nd slot 出货需满足 1st slot reward 的 Quality 小于 总 Quality - 380

假设你有 Treasure Artifact（1.03x）、Boss Luck IV（+10）和满级 Catacomb Box（+13）


### S

Chest Quality = `[(420 * 1.03) + 10 + 13] * 1.03 + 10 + 13 = 492`

1st slot reward 允许的最大 Quality 为 `492 - 380 = 112`

### S+

> 区别：在计算 Initial Quality 时 1.05x
> 
{: .note }
Chest Quality = `[(420 * 1.05 * 1.03) + 10 + 13] * 1.03 + 10 + 13 = 512`

1st slot reward 允许的最大 Quality 为 `512 - 380 = 132`

也就是说，S+ 时即使 1st slot reward 是 Combo 2、No Pain No Gain 2，仍有机会在第 2nd slot 出货，S 则不能

Learn more at [Loot Calculator](https://calc.pigicial.com/)
