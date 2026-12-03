---
locale: "ko"
title: "Prompt Engineering이란 무엇인가?"
seoTitle: "Prompt Engineering이란? 프롬프트 엔지니어링 입문 | Luffy Liu"
description: "알라딘의 요술 램프와 짐바브웨 달러 사례에서 출발해 Prompt Engineering(프롬프트 엔지니어링)의 개념, 자연어 프로그래밍 시대, 그리고 연습을 시작하기 위한 공식 주요 대규모 언어 모델 접속 경로를 소개합니다."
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
    label: "프롬프트 엔지니어링"
  - id: "ai-basics"
    label: "AI 입문"
draft: false
---

Prompt Engineering(프롬프트 엔지니어링)은 대규모 언어 모델을 사용할 때 **효율적이고 정확한** Prompt(프롬프트)를 작성하는 과정을 말합니다.

이렇게 말하면 조금 추상적으로 들릴 수 있으니 예를 하나 들어 보겠습니다.

지금 여러분에게 알라딘의 요술 램프가 있고, 램프의 요정이 소원 세 가지를 들어주겠다고 했다고 가정해 봅시다. 우리는 먼저 어떻게 말해야 소원의 효과가 가장 좋을지 **고민**하고, 요정이 정확히 **이해**할 수 있도록 신경 쓸 것입니다. 원래는 세상에서 가장 부유한 사람으로 만들어 달라고 빌려 했는데, 소원을 잘못 말해서 요정이 **오해**하는 바람에 세상에서 가장 가난한 사람이 되어 버리면 안 되니까요.

또 다른 예로, 원래 마음속으로는 요정에게 **1조 달러**를 달라고 하고 싶었는데 정작 입 밖으로는 `1조를 주세요`라고만 말했다면 어떨까요? 요정은 **무작위로** 통화를 골라 줄 수도 있고, 하필이면 **짐바브웨 달러**를 줄지도 모릅니다. 당연히 우리가 원했던 결과는 아니겠지요.

> [위키백과](https://zh.wikipedia.org/zh-hans/%E6%B4%A5%E5%B7%B4%E5%B8%83%E9%9F%8B%E5%85%83#%E7%AC%AC%E4%B8%89%E4%BB%A3)에 따르면 제3세대 짐바브웨 달러 1조는 미화 1달러에 해당합니다.

어렵지 않게 알 수 있듯이, 우리가 램프의 요정에게 비는 소원이 바로 Prompt이며, 소원이 제대로 이루어지는지는 Prompt를 얼마나 잘 썼느냐에 달려 있습니다. 그래서 더 좋은 Prompt를 작성하는 방법을 연구하는 새로운 분야인 Prompt Engineering이 탄생했고, 이와 함께 Prompt Engineer(프롬프트 엔지니어)라는 새로운 직무도 생겨났습니다.

위의 비유를 정리해 보면 아주 명확합니다. 램프의 요정 = 대규모 언어 모델(대규모 언어 모델은 여러 종류가 있지만, 이 튜토리얼에서는 ChatGPT를 대표로 삼겠습니다), 요정에게 비는 소원 = ChatGPT에 보내는 내용 = Prompt입니다. 결국 ChatGPT가 우리가 맡긴 작업을 얼마나 훌륭하게 해내는지는 Prompt의 완성도에 달려 있습니다.

## 자연어 프로그래밍 시대

채용 사이트에서 **Prompt**를 키워드로 검색해 보면 관련 공고가 아주 많고, 연봉 수준도 꽤 높다는 것을 볼 수 있습니다.

![Boss Zhipin(Boss直聘)의 Prompt 엔지니어 관련 채용 공고](assets/boss-prompt-1.png)

그중 월급 40k~60k 수준의 공고 하나를 클릭해 상세 요건을 들여다보면, 사실 요구 사항이 그리 까다롭지 않습니다. 핵심은 더 좋은 Prompt를 작성하는 능력입니다. 이 튜토리얼을 끝까지 공부한다면 누구나 충분히 해낼 수 있습니다.

![Boss Zhipin(Boss直聘)의 Prompt 엔지니어 채용 상세 요건](assets/boss-prompt-2.png)

지금 AI는 아직 발전의 초기 단계에 있지만, AI로 효율을 높이는 본질은 여전히 입력 + 출력이며, 그 입력 내용이 바로 우리의 Prompt입니다. 예전에는 어떤 일을 자동화하거나 구현하려면 Python, Java 같은 프로그래밍 언어에 의존해야 했습니다. 이런 언어는 배우는 진입 장벽 자체가 높고, 실제 문제를 해결하려면 풍부한 경험까지 필요합니다. 반면 Prompt Engineer에게는 그런 장벽이 전혀 없습니다. 우리가 AI에 입력하는 Prompt는 한국어, 중국어, 영어, 일본어 같은 인간의 언어이기 때문입니다. 그래서 Prompt Engineer는 **자연어 프로그래머**라고 부를 수도 있습니다.

AI 시대가 발전함에 따라 Prompt Engineer는 분명 주류로 자리 잡을 것이고, 전통적인(프로그래밍 언어로 코드를 작성하는) 초급 개발자를 점차 대체해 나갈 것입니다. 오늘날 더 이상 아무도 **이진 천공 테이프 프로그래밍**을 쓰지 않는 것처럼(효율이 너무 낮으니까요), 미래에는 Python이나 Java로 코드를 짜는 사람도 사라지고 자연어 프로그래밍이 그 자리를 대신하게 될지도 모릅니다.

> 다음 내용은 ChatGPT가 작성한 설명입니다.
>
> 이진 천공 테이프 프로그래밍은 오래된 컴퓨터 프로그래밍 방식으로, “종이 테이프”라는 매체를 사용해 프로그램 명령어를 표현했습니다. 종이 테이프의 각 위치에는 구멍을 뚫거나 뚫지 않을 수 있었으며, 구멍이 뚫린 위치와 뚫리지 않은 위치가 각각 하나의 이진 비트(0 또는 1)를 나타냈습니다. 이렇게 종이 테이프에 구멍을 뚫어 프로그램의 명령어와 데이터를 부호화했습니다.
>
> 이진 천공 테이프 프로그래밍에서는 프로그래머가 직접 종이 테이프에 구멍을 뚫어 명령어를 입력해야 했습니다. 구멍의 위치와 패턴에 따라 서로 다른 명령과 동작이 결정되었습니다. 예를 들어 일련의 구멍 패턴으로 데이터 불러오기, 산술 연산 실행, 조건 분기 등을 표현할 수 있었습니다.
>
> 종이 테이프의 부호화가 끝나면 이를 천공기나 컴퓨터에 넣어 실행했습니다. 기계는 종이 테이프의 구멍 패턴을 읽어 그에 해당하는 동작을 수행했습니다. 이러한 방식은 하드웨어 세부 사항을 깊이 알아야 하고 오류가 나기 쉬운 저수준 프로그래밍 형태였습니다.
>
> 하지만 이진 천공 테이프 프로그래밍은 현대 컴퓨터 분야에서는 이미 구식이 되었습니다. 현대의 컴퓨터는 더 높은 추상화 수준과 편리한 작성 방식을 제공하는 고급 프로그래밍 언어와 어셈블리어를 사용하며, 종이 테이프 대신 전자 메모리에 프로그램을 저장하고 실행합니다.

## 어떻게 Prompt Engineer가 될 수 있을까요?

앞에서 말씀드렸듯이 Prompt 엔지니어가 되기 위해 특별한 사전 지식이 필요한 것은 아닙니다. 인간의 언어 중 하나를 다룰 줄 알고 어느 정도의 창의력만 있다면, 이 튜토리얼을 통해 매우 뛰어난 Prompt 엔지니어가 될 수 있습니다.

혹시 조금 걱정이 되실 수도 있지만, 계산기가 등장한 덕분에 우리가 모든 수학 공식의 원리나 유도 과정을 몰라도 정확하고 빠르게 답을 구할 수 있게 된 것과 같습니다. AI의 등장 역시 특정 학문의 지식을 모르거나 프로그래밍 기술을 전혀 몰라도, AI를 통해 다양하고 복잡한 작업을 해낼 수 있게 해 줍니다.

AI가 발전하고 보급될수록 지식의 장벽은 점점 낮아지고, 대신 AI가 갖추지 못한 인간 고유의 창의력과 상상력이 더욱 중요해집니다. 물론 그렇다고 앞으로 사람이 공부를 안 해도 된다는 뜻은 아닙니다. 폭넓고 다양한 지식을 쌓을수록 인간의 창의력과 상상력은 훨씬 더 풍부해지기 때문입니다.

아인슈타인이 남긴 말처럼, 문제를 해결하는 것보다 문제를 제기하는 것이 더 중요할 때가 많습니다.

이는 상상력이 지식보다 더 중요하다는 사실을 보여 줍니다. 지식은 인류 문명이 과거에 축적해 온 총합으로, 아무리 방대해 보여도 결국 유한하지만 상상력은 무한하기 때문입니다. 앞으로 모든 개인과 기업은 과거의 반복적이고 고정적이며 번거롭고 비효율적인 업무 방식에서 벗어나 ChatGPT 같은 AI 도구를 더 잘 활용해야 합니다. 인간은 창의력과 상상력을 발휘해 올바른 지시를 내리고, AI가 그에 맞는 작업을 수행함으로써 생산성의 기하급수적인 도약을 이루어야 합니다.

## AI가 인간을 멍청하게 만들까요?

정답은 “아니요”입니다.

오히려 AI는 인간을 더 똑똑하고 창의적으로 만들어 줍니다. 기계적인 반복 작업에 매달릴 필요 없이, 무엇을 해야 할지, 그리고 어떻게 하면 AI가 우리를 위해 더 잘 일하게 할 수 있을지를 고민하는 데 집중할 수 있기 때문입니다.

계산기가 등장하면서 인간은 이미 알려진 계산에 매달리지 않고 그 도구를 활용해 더 고차원적인 공식을 빠르게 유도해 낼 수 있었고, 인간의 계산 능력이 사라지기는커녕 오히려 수학 분야에서 끊임없이 새로운 돌파구를 만들어 냈습니다.

관심이 있다면 다음 기사도 한번 읽어 보세요: [The big idea: will AI make us stupid?](https://www.theguardian.com/books/2023/jun/19/the-big-idea-will-ai-make-us-stupid)

## 무엇을 준비해야 하나요?

컴퓨터나 스마트폰 한 대만 있으면 충분합니다. 이 강의에서는 주로 [ChatGPT](https://chatgpt.com)를 예로 들어 설명하고 시연하지만, 강의에서 다루는 방법은 다른 주요 대규모 언어 모델에도 똑같이 적용됩니다. 아래 공식 웹사이트 중 원하는 곳에 접속해 바로 연습해 보실 수 있습니다.

해외 주요 대규모 언어 모델:

- [ChatGPT](https://chatgpt.com)
- [Gemini](https://gemini.google.com)
- [Claude](https://claude.ai)

중국 내 뛰어난 대규모 언어 모델들도 함께 활용할 수 있으며, 이 강의에서 배우는 모든 내용은 아래 모델에서도 동일하게 통합니다.

- [천원(Qwen)](https://www.qianwen.com/)
- [더우바오(Doubao)](https://www.doubao.com/)
- [DeepSeek](https://chat.deepseek.com/)
- [훈위안(Hunyuan)](https://hunyuan.tencent.com/)
- [Kimi](https://www.kimi.com/)
- [원신이옌(ERNIE Bot)](https://yiyan.baidu.com/)

> 자, 이제 **Prompt Engineer**가 되기 위한 여정을 시작해 여러분만의 미래를 열어 봅시다! 학습 소감이나 피드백은 [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback)에 자유롭게 남겨 주세요.

## 시리즈 목차

1. **소개: Prompt Engineering이란 무엇인가?**
2. [Hello ChatGPT](/tutorials/prompt-engineering/first-conversation/)
3. [Tokens란 무엇인가?](/tutorials/prompt-engineering/tokens/)
4. [확률과 온도](/tutorials/prompt-engineering/probability-temperature/)
5. [좋은 출력을 얻는 여섯 가지 기법](/tutorials/prompt-engineering/clear-instructions/)
6. [구조화 Prompt 템플릿과 기법](/tutorials/prompt-engineering/structured-prompts/)
7. [GPT로 JSON 데이터 출력하기](/tutorials/prompt-engineering/json-output/)
8. [XML 태그 제대로 활용하기](/tutorials/prompt-engineering/xml-delimiters/)
9. [생각의 사슬 프롬프팅: 단계별 사고로 AI 정확도 높이기](/tutorials/prompt-engineering/complex-tasks/)

> **함께 이야기 나누기:** 이 시리즈는 [gptpmt.com](https://gptpmt.com)에도 함께 연재됩니다. 제 X([@luffyliux](https://x.com/luffyliux))를 팔로우해 AI와 1인 개발 실전 이야기를 나누거나, 저희가 만드는 AI 프론트엔드 디자인 컴포넌트와 가이드 [LayQ](https://layq.dev)도 둘러보세요.

**다음 장:** [Hello ChatGPT](/tutorials/prompt-engineering/first-conversation/)
