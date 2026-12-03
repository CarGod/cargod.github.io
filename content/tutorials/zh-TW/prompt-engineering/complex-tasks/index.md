---
locale: "zh-TW"
title: "思維鏈提示：如何透過逐步思考提升 AI 的準確性"
seoTitle: "思維鏈提示（CoT）：讓 AI 逐步思考 | Luffy Liu"
description: "透過柯比和喬丹以及「三個人三天喝了三桶水」的經典案例，掌握思維鏈（CoT）提示技巧，並用 <thinking> 與 <answer> 分離推理與最終答案。"
slug: "complex-tasks"
contentKey: "tutorial.prompt-engineering.complex-tasks"
translation_of: "/tutorials/prompt-engineering/complex-tasks/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 9
media_base: "shared:prompt-engineering.complex-tasks"
tags:
  - id: "prompt-engineering"
    label: "提示工程"
  - id: "task-decomposition"
    label: "任務拆解"
draft: false
---

## 讓 AI 思考

當我們面對一個複雜的問題或任務，怎麼優化 `Prompt` 都沒有效果時，可以讓 AI 在提供答案之前進行逐步的思考，通常這種方式能夠顯著提高 AI 的準確性。

這種技術被稱為：**思維鏈（CoT）提示**。

## 為什麼需要讓 AI 思考？

想像一下，當我們突然被人喊去處理或者回答一個複雜的問題，如果不加思索地直接去做或者說出答案，我們的表現能好到哪裡去？這時候大機率就會出錯。

同樣的，如果做之前能夠先思考一下，這個時候我們的表現通常會更好。

這樣的策略，在 AI 大型語言模型中同樣適用。

> 需要注意的是，AI 的思考必須要把思考內容輸出出來，才是真正的思考，僅僅讓 AI 思考而不把思考過程輸出出來，等於沒有思考。

## 思維鏈（CoT）提示

### 如何逐步思考？

最簡單的方法就是，在我們的 Prompt 中增加「**逐步思考**」這句話，例如：

**Prompt：**

```text
柯比和喬丹是否來自同一個國家？請逐步思考。
```

**ChatGPT：**

```text
柯比·布萊恩（Kobe Bryant）來自美國，出生於賓夕法尼亞州費城，而麥可·喬丹（Michael Jordan）也是美國人，出生於紐約州布魯克林區。因此，柯比和喬丹都來自同一個國家，即美國。他們是兩位享有盛譽的籃球運動員，對於籃球界都有著不可磨滅的影響力。
```

### 更複雜的問題

**Prompt：**

```text
三個人三天喝了三桶水，請問九個人九天喝了幾桶水？請直接給出你的答案。
```

因為大部分 AI 在面對這種問題時通常會在系統的預設 Prompt 裡面增加思維鏈技術，所以為了更好地展示思維鏈技術，我們需要在 Prompt 中阻止 AI 思考，讓它直接給出答案。

最終 AI 輸出的答案是：9 桶水，這明顯是錯誤的答案。

> 對於這種複雜的推理問題，類似於 GPT-3.5 這樣的模型是很難回答正確的，我們不僅需要告訴它一步一步分析，還需要在關鍵的地方給它進行一定的**指導**。就像我們面對一個什麼都能幹的實習生，他處理一個複雜的問題怎麼都弄不好，讓他自己去想一想也想不明白，這時候我們就需要給他一定的指導，得到這個指導後，他就能正確地處理這個問題了。

修改我們的 Prompt：

**Prompt：**

```text
三個人三天喝了三桶水，請問九個人九天喝了幾桶水？

請先進行思考，然後一步一步地分析，最終給出正確答案：

1. 你需要先計算出三個人一天喝了多少水
2. 計算出一個人一天需要喝多少水
3. 結合 1 和 2 的結果，計算出九個人九天需要喝多少水
```

最終 GPT-3.5 這樣沒那麼強大的模型，也能得到正確的答案（27 桶水）。

![三個人三天喝了三桶水，九個人九天喝了幾桶水？](assets/drink_result.png)

## 更好地處理思考過程

為了更容易地將 AI 的逐步推理與其最終回應分開，我們可以考慮使用 XML 標籤，如 `<thinking>` 和 `<answer>`。可以在 Prompt 中指示 AI 將思考過程放在 `<thinking>` 標籤內，將最終答案放在 `<answer>` 標籤內。

這是一個使用此方法的範例提示：

**Prompt：**

```text
[Prompt 的其餘部分] 在回答問題之前，請在 <thinking></thinking> 標籤內逐步思考。然後，在 <answer></answer> 標籤內提供你的最終答案。
```

這樣 AI 的輸出格式大概是這樣的：

**ChatGPT：**

```text
<thinking>
[逐步推理問題]
</thinking>

<answer>[最終答案]</answer>
```

這樣如果我們後續有需要，可以使用程式碼，輕易地擷取 `<answer></answer>` 中的內容，而對使用者或其他人屏蔽 `<thinking></thinking>` 過程。

> 本系列同步發布於 [gptpmt.com](https://gptpmt.com)。歡迎到 [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback) 發表學習心得與回饋問題，歡迎關注我的 X（[@luffyliux](https://x.com/luffyliux)），也歡迎了解 [LayQ](https://layq.dev)。

**上一章：** [善用 XML 標籤](/tutorials/prompt-engineering/xml-delimiters/)

**回到導讀：** [什麼是 Prompt Engineering？](/tutorials/prompt-engineering/)
