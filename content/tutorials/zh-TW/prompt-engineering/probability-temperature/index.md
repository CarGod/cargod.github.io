---
locale: "zh-TW"
title: "機率與溫度"
seoTitle: "機率與溫度：為什麼 ChatGPT 每次回答不同 | Luffy Liu"
description: "透過 3500^20、I love 逐步預測與小王子兩次實驗，理解大型語言模型如何按機率隨機取樣產生句子，以及 temperature 參數的作用。"
slug: "probability-temperature"
contentKey: "tutorial.prompt-engineering.probability-temperature"
translation_of: "/tutorials/prompt-engineering/probability-temperature/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 4
media_base: "shared:prompt-engineering.probability-temperature"
tags:
  - id: "prompt-engineering"
    label: "提示工程"
  - id: "model-sampling"
    label: "模型取樣"
draft: false
---

## 複習一下

上節課我們講了 ChatGPT 的 Tokens 和 Token IDS，就像我們小時候學習說話的時候，老師總是從最基本的字和詞教起，當我們累積了足夠多的字和詞後，才能學會如何組裝成句子。

在訓練過程中，ChatGPT 會使用 BPE 演算法將大量的文字資料拆分成基本的「字和詞（token）」，這些字和詞還會有一個唯一的 ID。

如果覺得不能理解，可以回過頭去看[上一章節](/tutorials/prompt-engineering/tokens/)的內容。

## 句子是怎麼產生的？

現在，ChatGPT 已經擁有了足夠多的 token，但它是如何把這些 token 組裝成句子的呢？

思考一下人類說話的過程，當我想表達自己喜歡一個東西的時候，我會說：

**Luffy：**

```text
我喜歡gptpmt
```

這一切看起來那麼簡單和自然，但是對於電腦來說無比複雜。以中文為例，常用的漢字有 3500 個，兩兩組合就有 3500^2（1225 萬）種；哪怕只是寫一個 20 個字的短句，都可以產生 3500^20 種組合，計算出來的結果大概是這樣的：

**3500 的 20 次方計算結果：**

```text
76095835015880585670471191406250000000000000000000000000000000000000000
```

這還僅僅只是 20 個字的句子，如果是一段話幾百個字、一篇文章幾千個字，那麼計算出來的結果就更恐怖了。這樣的組合是一個天文數字，比地球上的砂礫數量還要多。

電腦絕對不可能記憶並理解每個句子或每個詞的意思，那我們如何讓電腦正確回答我們的問題呢？

這在過去困擾了人們很久，而 GPT 使用了一種非常巧妙和簡單的方法。

還記得上節課我們說的：人類是一個字一個字、一個詞一個詞地說話嗎？

ChatGPT 在使用 BPE 演算法將大量文字內容拆分成 token 之後，會透過模型訓練學習不同上下文下每個 token 出現的機率。當我們組裝一個句子發給 ChatGPT，它就會呼叫自身的模型詢問：這句話的下一個 token 應該是什麼？

例如：

**Prompt：**

```text
I love
```

ChatGPT 內部會拿著 `I love` 去請求自己的模型，並得到一個 token 的列表，因為是英文，我們得到的可能剛好是一個英文單字：

**`I love` 的下一個候選 token：**

```text
"you" - 機率約為 0.15
"it" - 機率約為 0.08
"him" - 機率約為 0.06
"her" - 機率約為 0.05
"this" - 機率約為 0.04
```

ChatGPT 會隨機選擇一個 token，例如選擇了 `you`，這句話就變成了 `I love you`，然後 ChatGPT 會拿著 `I love you` 繼續請求自己的模型，再次得到一個 token 列表：

**`I love you` 的下一個候選 token：**

```text
"too" - 機率約為 0.20
"so" - 機率約為 0.10
"more" - 機率約為 0.08
"very" - 機率約為 0.06
"always" - 機率約為 0.05
```

假如選擇了 `too` 繼續：

**`I love you too` 的下一個候選 token：**

```text
"." - 機率約為 0.40
"!" - 機率約為 0.10
"," - 機率約為 0.08
"?" - 機率約為 0.05
"..." - 機率約為 0.04
```

假如選擇了 `.` 繼續：

**`I love you too.` 的下一個候選 token：**

```text
"<eos>" - 表示句子結束的特殊 token，機率約為 0.80
"!" - 機率約為 0.05
"?" - 機率約為 0.04
"," - 機率約為 0.03
"..." - 機率約為 0.02
```

假如選擇了 `<eos>`，ChatGPT 就會把最終的話傳回給我們：`I love you too.`

整個過程是 ChatGPT 內部的配對機制，無論我們傳送什麼 Prompt 過去，ChatGPT 都是一個 token 一個 token 配對的過程，最終傳回給我們一段完整的內容。

**ChatGPT 內部處理過程：**

```text
I love
I love you
I love you too
I love you too.
<eos>
```

這個處理過程我們是看不到的，最終只能看到它輸出了 `I love you too.`，但我們要清楚它內部是這麼處理的。

## 溫度（temperature）

一個有意思的猜想：ChatGPT 每次都是選擇機率最高的那個 token 嗎？

我們來試一下。

**Prompt：**

```text
從前有一個小王子
```

**ChatGPT：**

```text
從前有一個小王子，他生活在一個遙遠的星球上。這個星球很小，上面只有一朵玫瑰花和一顆火山。

小王子對他的玫瑰花非常寵愛，花朵也對他展示出驕傲和嬌氣的性格。但小王子感到孤獨，他渴望探索更廣闊的世界，於是他離開了自己的星球。

他開始了一段冒險之旅，途中他遇到了各種各樣的奇特和有趣的生物，包括一隻狐狸和一位善良的飛行員。透過和這些生物的相處，小王子學到了許多關於友誼、愛和責任的重要教訓。

在他的旅程中，小王子來到了地球，他遇見了各種不同類型的人類，包括一個自大狂的國王、一個貪婪的商人和一個渴望權力的人。這些經歷讓小王子對人類的行為感到困惑和悲傷。

最終，小王子明白了真正的價值和意義，並且渴望回到自己的星球，重新與他的玫瑰花相聚。他意識到，真正重要的東西不是外在的物質，而是心靈的純淨和真摯的情感。

小王子的故事以一種寓言的方式傳達了成長、人性和愛的主題。它提醒我們關注內心的聲音，珍惜真摯的情感，並在追求物質財富的過程中不要忘記自己真正的目標。這個故事至今仍然深受人們喜愛，它帶給讀者們許多關於生活和人性的啟示。
```

![ChatGPT 第一次續寫「從前有一個小王子」](assets/basics_probability1.png)

可以看到 ChatGPT 輸出了一大段內容，如果我們再傳送同樣的 Prompt 給它會發生什麼呢？

為了保證測試不受上一次資料的影響，我們需要**新開一個** ChatGPT 聊天視窗。

**Prompt：**

```text
從前有一個小王子
```

**ChatGPT：**

```text
從前有一個小王子，他來自一個遙遠的星球。他的星球非常小，上面只有一朵玫瑰花和一些奇特的小動物作為陪伴。

小王子對他的星球感到厭倦，他渴望冒險和新的經歷。於是他決定離開家鄉，去探索宇宙的奧秘。

他穿過了一個個陌生的星球，遇到了各種各樣的人和事物。他遇到了一個自大狂妄的國王，一個貪婪的商人，一個自以為是的地理學家，還有一個酒鬼。

然而，小王子最珍惜的是他在一顆小行星上遇到的一隻狐狸。他和狐狸成為了朋友，並且學到了一些重要的人生智慧。狐狸告訴小王子，只有用心才能看清真正重要的事物，而且只有與某個人建立了深厚的情感關係，這個人才會變得獨一無二。

小王子也在地球上遇到了一個飛行員，他們成為了好朋友。飛行員幫助小王子修理了他的飛船，並且與他分享了許多關於人類的故事和思考。

最終，小王子決定回到自己的星球，重新和他那唯一的一朵玫瑰花團聚。他明白了對於他來說，家庭和友誼才是最重要的東西。

小王子的故事告訴我們要珍惜身邊的人和事物，用心去體驗生活中的美好，而不是追求無盡的追求和物質財富。他的冒險經歷讓他成長，並且讓我們思考人類存在的意義和價值。
```

![ChatGPT 第二次續寫「從前有一個小王子」](assets/basics_probability2.png)

我們發現兩次輸出的內容雖然一開始有些相似，但後面的內容就不太一樣了。如果真的 ChatGPT 預設就選擇機率最高的 token，那按理說每次輸出的結果都是一樣的。

所以結果只有一個可能：ChatGPT 並不是每次都固定選擇機率最高的那個 token，而是會按機率進行隨機取樣。

這一點在 OpenAI 的官方文件裡也能找到答案：

### 為什麼模型的輸出不一致？

![OpenAI 官方文件：為什麼模型輸出不一致](assets/basics_probability3.png)

文件裡提到了一個有意思的參數：temperature，中文直譯過來可以稱為：溫度。

[官方文件：Why are model outputs inconsistent?（已遷移至 Text generation）](https://platform.openai.com/docs/guides/text)

### 溫度的作用？

![OpenAI 官方文件：溫度參數如何影響輸出](assets/basics_probability4.png)

[官方文件：Understanding tokens and probabilities（已遷移至 Chat API 參考）](https://platform.openai.com/docs/api-reference/chat/create)

不難看出，temperature 的作用是用來控制結果的多樣性的，temperature 越高，結果的多樣性越大；temperature 越低，結果的多樣性越小。

當我們想要 ChatGPT 每次都給一個匹配度最高的結果時，可以將 temperature 設定為 0，這將大機率得到機率最高的結果，多次傳送 Prompt 得到的結果也大機率是一致的。

如果我們想要 ChatGPT 輸出的內容更多樣化，例如在文案、創意素材生成方面，就可以把 temperature 設定為 0.7 或 0.8 以獲得更高的創造力。

### 如何調整溫度？

temperature 範圍：**0~2**，通常建議設定為 0.7，當 temperature 超過 1 的時候，結果會非常隨機，幾乎無法正常使用。

假如我們使用的是 ChatGPT 網頁版，它預設採用偏具創造力的溫度設定（具體數值官方未公開），所以 ChatGPT 網頁聊天還是非常具有創造力的。但遺憾的是這個值我們無法修改，這是在呼叫 OpenAI 介面（API）的時候，介面中有一個 temperature 的參數，透過這個參數可以傳遞具體的值。

如果你不是一位開發者，**不用擔心**，了解了這個原理將幫助你更好地使用 ChatGPT 解決各種問題。如果你是一位開發者，並已經在使用 OpenAI 的介面，可以嘗試調整一下 temperature 的值，或許對你的結果會更有幫助。

> 恭喜學完本章節，歡迎到 [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback) 發表學習心得以及回饋問題。本系列同步發布於 [gptpmt.com](https://gptpmt.com)，歡迎關注我的 X（[@luffyliux](https://x.com/luffyliux)）或了解 [LayQ](https://layq.dev)。

**上一章：** [什麼是 Tokens？](/tutorials/prompt-engineering/tokens/)

**下一章：** [獲得優質輸出的六大技巧](/tutorials/prompt-engineering/clear-instructions/)
