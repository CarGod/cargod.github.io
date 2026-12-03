---
locale: "zh-TW"
title: "什麼是 Prompt Engineering？"
seoTitle: "什麼是 Prompt Engineering？提示工程入門 | Luffy Liu"
description: "從阿拉丁神燈與辛巴威幣的例子說起，介紹 Prompt Engineering（提示工程）的概念、自然語言程式設計時代，以及開始練習所需的官方主流大型語言模型入口。"
slug: "prompt-engineering"
contentKey: "tutorial.prompt-engineering"
translation_of: "/tutorials/prompt-engineering/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 1
media_base: "shared:prompt-engineering"
tags:
  - id: "prompt-engineering"
    label: "提示工程"
  - id: "ai-basics"
    label: "AI 入門"
draft: false
---

Prompt Engineering（提示工程）是指在使用大型語言模型時，編寫**高效、準確**的 Prompt（提示）的過程。

這麼說可能會比較抽象，舉個例子：

假如現在你有一個阿拉丁神燈，燈神讓你許三個願望。首先我們會**思考**如何讓願望的效果更好，確保燈神能夠**理解**。要避免我們本來想的是讓燈神把我們變成世界上最富有的人，結果願望沒說好，導致燈神**誤解**了，把我們變成了世界上最貧窮的人。

或者我們本來想的是讓燈神給我**一兆美元**，但對燈神說的是：`請你給我一兆`，燈神可能就會**隨機**給我們一種貨幣，有可能給我們的就是**辛巴威幣**了。顯然，結果並不是我們想要的。

> 根據[維基百科](https://zh.wikipedia.org/zh-hans/%E6%B4%A5%E5%B7%B4%E5%B8%83%E9%9F%8B%E5%85%83#%E7%AC%AC%E4%B8%89%E4%BB%A3)，第三代辛巴威幣 一兆 = 一美元。

不難發現，我們對燈神許下的願望就是 Prompt，而願望能否達成，取決於我們 Prompt 的好壞。於是就誕生了一個新的學科 Prompt Engineering，這個學科就是研究如何寫出更好的 Prompt，也由此誕生了一個新的工作職位 Prompt Engineer（提示工程師）。

透過上面的例子，我們不難看出：燈神 = 大型語言模型（大型語言模型有很多，在本教學中我們以 ChatGPT 作為代表），許下的願望 = 傳送給 ChatGPT 的內容 = Prompt。而最終 ChatGPT 能否很好地完成我們的任務，這都取決於 Prompt 的好壞。

## 自然語言程式設計時代

在求職網站以 **Prompt** 為關鍵字搜尋就能看到很多職缺，而且薪資都比較高。

![Boss直聘-Prompt 工程師相關職缺](assets/boss-prompt-1.png)

我們以其中一個 40k-60k 的為例，點進去看一下職缺的具體要求，發現其實要求並不高，就是寫出更好的 Prompt。只要學完本教學，每個人都能做到。

![Boss直聘-Prompt 工程師職缺具體要求](assets/boss-prompt-2.png)

現在 AI 還處於發展的初期階段，但 AI 提效的本質還是輸入 + 輸出，輸入的內容就是我們的 Prompt。過去我們想要做到一些事情，就需要依賴像 Python、Java 等程式語言。這些程式語言首先學習起來就有比較高的門檻，而且還需要豐富的經驗才能解決具體的問題。而 Prompt Engineer 完全沒有這些問題，因為我們輸入給 AI 的 Prompt，都是人類的語言：中文、英文、日文等等。所以 Prompt Engineer 還可以稱為：**自然語言程式設計師**。

隨著 AI 時代的發展，Prompt Engineer 一定會成為主流，並且逐漸取代傳統（以程式語言寫程式的人）的初級工程師。就像今天不再會有人使用**二進位打孔程式設計**一樣（那效率太低了），未來可能也不會再有人使用 Python 或 Java 進行程式設計了，取而代之的是自然語言程式設計。

> 以下內容來自 ChatGPT：
>
> 二進位打孔程式設計是一種古老的電腦程式設計方式，它使用一種稱為「紙帶」的介質來表示程式指令。紙帶上的每個位置都可以被打孔或未打孔，而每個打孔或未打孔的位置表示一個二進位位元（0 或 1）。透過在紙帶上打孔的方式，可以編碼程式的指令和資料。
>
> 在二進位打孔程式設計中，程式設計師需要手動在紙帶上打孔來表示程式的指令。打孔的位置和模式決定了不同的指令和操作。例如，可以用一系列打孔來表示載入資料、執行算術操作、條件跳轉等。
>
> 一旦程式的紙帶編碼完成，它可以被載入到打孔機或電腦中進行執行。打孔機會讀取紙帶上的打孔模式，並根據它們執行相應的操作。這種程式設計方式是一種低階的程式設計形式，需要對硬體細節有很高的了解，並且容易出錯。
>
> 然而，二進位打孔程式設計在現代電腦領域已經過時。現代電腦通常使用高階程式語言和組合語言來編寫程式，這些語言提供了更高的抽象層級和更方便的程式設計方式。而且，現代電腦使用電子記憶體而不是紙帶來儲存和執行程式。

## 如何成為 Prompt Engineer？

就像我們前面所說的，成為 Prompt 工程師並不需要你掌握什麼知識，只要懂得任意一門人類的語言，並且具有一定的創造力，那麼你就能透過本教學成為一名非常優秀的 Prompt 工程師。

或許你對此有些擔心，但正如計算機的出現，使得人類即使不了解某個數學公式的原理或推導過程，依然可以準確、快速地獲得結果一樣。AI 的出現同樣可以使人類即使不了解某個學科的知識，甚至不懂任何程式設計技術，也能夠透過 AI 完成各種複雜的任務。

AI 的發展和普及，會逐漸弱化知識的壁壘，轉而更加依賴人類的創造力和想像力，這是 AI 所不具備的。但這並不意味著人類以後就不需要學習了，豐富多樣的知識累積能夠幫助人類更具有創造力和想像力。

正如愛因斯坦曾經說過的話：提出一個問題往往比解決一個問題更重要。

這說明了想像力比知識更重要，因為知識是人類文明過去累積的總和，雖然浩如煙海但總是有限的，而想像力是無限的。未來每一個人、每一家企業都應該從過去重複、固定、繁瑣、低效的工作和模式中解脫出來，更好地運用 ChatGPT 這樣的 AI 工具。充分發揮人類的創造力和想像力，人類下達正確的指令，AI 完成相應的工作，從而實現生產力的指數級突破。

## AI 會導致人類變笨嗎？

答案是：不會。

相反，AI 只會讓人類更聰明、更具有創造力。因為我們不用再去做那些機械式的重複工作，只需要思考要做什麼、怎麼讓 AI 更好地為我們工作就可以了。

就像計算機的出現使得人類可以不關注已知的知識，而是利用這個工具去更快速地推導更進階的公式，不但沒有讓人類喪失計算能力，反而使我們在數學領域不斷有新的突破。

有興趣的可以瀏覽一下這篇文章：[The big idea: will AI make us stupid?](https://www.theguardian.com/books/2023/jun/19/the-big-idea-will-ai-make-us-stupid)

## 我需要準備什麼？

除了一台電腦或者一部手機外，本課程主要以 [ChatGPT](https://chatgpt.com) 為例進行教學和示範，當然課程中的方法同樣適用於其他主流大型語言模型，你可以直接造訪下面任意一款模型的官網進行練習：

海外主流大型語言模型：

- [ChatGPT](https://chatgpt.com)
- [Gemini](https://gemini.google.com)
- [Claude](https://claude.ai)

同時大家也可以使用中國大陸優秀的大型語言模型，課程中學到的所有知識，在這些大型語言模型中也是通用的：

- [千問](https://www.qianwen.com/)
- [豆包](https://www.doubao.com/)
- [DeepSeek](https://chat.deepseek.com/)
- [混元](https://hunyuan.tencent.com/)
- [Kimi](https://www.kimi.com/)
- [文心一言](https://yiyan.baidu.com/)

> 現在，讓我們踏上 **Prompt Engineer** 的學習之路，開啟屬於你的未來吧！歡迎到 [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback) 發表學習心得以及回饋問題。

## 系列目錄

1. **導讀：什麼是 Prompt Engineering？**
2. [Hello ChatGPT](/tutorials/prompt-engineering/first-conversation/)
3. [什麼是 Tokens？](/tutorials/prompt-engineering/tokens/)
4. [機率與溫度](/tutorials/prompt-engineering/probability-temperature/)
5. [獲得優質輸出的六大技巧](/tutorials/prompt-engineering/clear-instructions/)
6. [結構化 Prompt 範本與技巧](/tutorials/prompt-engineering/structured-prompts/)
7. [讓 GPT 輸出 JSON 資料](/tutorials/prompt-engineering/json-output/)
8. [善用 XML 標籤](/tutorials/prompt-engineering/xml-delimiters/)
9. [思維鏈提示：如何透過逐步思考提升 AI 的準確性](/tutorials/prompt-engineering/complex-tasks/)

> **延伸交流：** 本系列同步發布於 [gptpmt.com](https://gptpmt.com)。歡迎關注我的 X（[@luffyliux](https://x.com/luffyliux)）交流 AI 與獨立開發實踐，也歡迎了解我們做的 AI 前端設計元件與指南 [LayQ](https://layq.dev)。

**下一章：** [Hello ChatGPT](/tutorials/prompt-engineering/first-conversation/)
