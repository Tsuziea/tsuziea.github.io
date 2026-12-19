---
title: 如何对比伤害
parent: 杂项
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

## 伤害计算器

这个计算器使用简化公式

<div data-damage-calculator>
  <table style="width: 100%;">
    <thead>
      <tr>
        <th style="text-align: left;">属性</th>
        <th style="text-align: center;">数值</th>
        <th style="text-align: left;">Multi</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th style="text-align: left;"><label for="damage-strength">Strength</label></th>
        <td style="text-align: center;"><input id="damage-strength" type="number" data-stat="strength" value="0" min="0"></td>
        <td style="text-align: left;"><output data-stat-result="strength">0.00×</output></td>
      </tr>
      <tr>
        <th style="text-align: left;"><label for="damage-crit-damage">Crit Damage</label></th>
        <td style="text-align: center;"><input id="damage-crit-damage" type="number" data-stat="crit-damage" value="0" min="0"></td>
        <td style="text-align: left;"><output data-stat-result="crit-damage">0.00×</output></td>
      </tr>
      <tr>
        <th style="text-align: left;"><label for="damage-crit-chance">Crit Chance</label></th>
        <td style="text-align: center;"><input id="damage-crit-chance" type="number" data-stat="crit-chance" value="100" min="0"></td>
        <td style="text-align: left;"><output data-stat-result="crit-chance">1.00×</output></td>
      </tr>
    </tbody>
  </table>

  <p><strong>Damage: </strong><output data-damage-result>0.00×</output></p>
</div>

<script src="/assets/js/damage-calculator.js" defer></script>
