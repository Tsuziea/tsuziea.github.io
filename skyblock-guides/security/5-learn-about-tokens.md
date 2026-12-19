---
title: 了解令牌
parent: 安全
nav_order: 5
---
# 了解令牌

Token 是用于身份验证的凭证

OAuth 2.0 是一种授权框架，它允许第三方应用在用户授权的情况下使用 Token 访问特定资源，而不需要直接获取用户密码

在 Minecraft 的登录体系中，Token 用于证明用户已经完成相应的身份验证，从而允许客户端访问不同的服务

## 为什么 Token 被盗可以绕过 2FA

2FA 保护的是账号登录和身份验证过程

但是，攻击者直接获得已经通过身份验证的 Token 时，就可以直接使用该 Token 访问对应服务

## Token

| Token         | 用途与说明                                                                                    |
|---------------|------------------------------------------------------------------------------------------|
| Access Token  | 用于访问特定服务，生命周期通常较短<br>如果攻击者仍然持有有效 Refresh Token，即使 Access Token 过期，也可以继续获取新的 Access Token |
| Refresh Token | 用于获取新的 Access Token，生命周期可能长达数月                                                           |


## 登录流程

当 Launcher 使用 Microsoft 账号登录时，大致会经历以下过程

```mermaid
%%{init: {
  "theme": "dark",
  "themeVariables": {
    "fontSize": "18px",
    "primaryColor": "#273449",
    "primaryTextColor": "#ffffff",
    "primaryBorderColor": "#58a6ff",
    "lineColor": "#8b949e"
  },
  "flowchart": {
    "nodeSpacing": 40,
    "rankSpacing": 60,
    "curve": "basis"
  }
}}%%

flowchart LR
    A[Microsoft OAuth] --> B[Microsoft Token]
    B --> C[Xbox Live Auth]
    C --> D[Xbox Live Token]
    D --> E[XSTS Auth]
    E --> F[XSTS Token]
    F --> G[Minecraft]
```

随后，Minecraft 就可以使用 uuid 和 token 向 Minecraft Services API 发送请求，通过进服务认证

