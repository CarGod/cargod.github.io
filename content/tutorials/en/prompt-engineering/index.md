---
locale: "en"
title: "What Is Prompt Engineering?"
seoTitle: "What Is Prompt Engineering? Beginner's Guide | Luffy Liu"
description: "Starting from Aladdin's lamp and Zimbabwean dollars, learn what Prompt Engineering is, why we are entering the era of natural language programming, and which official LLMs you can practice with."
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
    label: "Prompt Engineering"
  - id: "ai-basics"
    label: "AI Basics"
draft: false
---

Prompt Engineering is the practice of writing **effective, accurate** prompts when working with large language models.

That might sound a bit abstract, so let's look at an example:

Imagine you have Aladdin's lamp, and the genie grants you three wishes. First, we would **think** carefully about how to phrase each wish so it delivers the best possible outcome and the genie can actually **understand** it. We want to avoid a situation where we meant to ask the genie to make us the richest person in the world, only to phrase it poorly, get **misunderstood**, and end up as the poorest person in the world instead.

Or suppose we wanted the genie to give us **one trillion US dollars**, but all we said was: `Please give me one trillion.` The genie might just pick a currency at **random**—and hand us **Zimbabwean dollars**. Obviously, that is not the result we wanted.

> According to [Wikipedia](https://zh.wikipedia.org/zh-hans/%E6%B4%A5%E5%B7%B4%E5%B8%83%E9%9F%8B%E5%85%83#%E7%AC%AC%E4%B8%89%E4%BB%A3), for the third Zimbabwean dollar, one trillion equaled one US dollar.

As you can see, the wish we make to the genie is our Prompt, and whether the wish turns out the way we want depends on how good our Prompt is. Out of this came a new discipline—Prompt Engineering—dedicated to studying how to write better prompts, along with a new job title: Prompt Engineer.

From that example, the parallel is easy to see: the genie = a large language model (there are many large language models out there; in this tutorial we use ChatGPT as our main example), and the wish = what we send to ChatGPT = the Prompt. Whether ChatGPT completes our task well comes down to the quality of the Prompt.

## The Era of Natural Language Programming

Search for **Prompt** on a job board and you'll find plenty of openings—many with very high salaries.

![Boss Zhipin job listings for Prompt Engineer roles](assets/boss-prompt-1.png)

Take one of those 40k–60k positions as an example. Click into the job description and you'll see the requirements aren't actually that intimidating: it really comes down to writing better prompts. Once you finish this tutorial, anyone can do it.

![Boss Zhipin job requirements for a Prompt Engineer role](assets/boss-prompt-2.png)

AI is still in the early stages of its development, yet the core of how AI boosts productivity remains input + output—and that input is our Prompt. In the past, getting a computer to do things meant relying on programming languages like Python or Java. Those languages have a steep learning curve and require years of experience to solve real-world problems. A Prompt Engineer faces none of those barriers, because the prompts we give AI are written in human language: Chinese, English, Japanese, and so on. That's why a Prompt Engineer can also be called a **natural language programmer**.

As the AI era unfolds, Prompt Engineers are bound to become mainstream and gradually replace traditional junior programmers (people who write programs using conventional programming languages). Just as nobody uses **punched-tape binary programming** today—it's simply too inefficient—in the future, people may no longer need to program in Python or Java either, with natural language programming taking their place.

> The following explanation comes from ChatGPT:
>
> Punched-tape binary programming is an ancient method of computer programming that used a medium called "paper tape" to represent program instructions. Each position on the tape could be either punched or unpunched, representing a single binary digit (0 or 1). By punching holes in the paper tape, programmers encoded both instructions and data.
>
> In punched-tape binary programming, programmers had to manually punch holes in the tape to represent each instruction. The position and pattern of the holes determined different instructions and operations—for example, a specific sequence of holes might load data, perform an arithmetic operation, or execute a conditional jump.
>
> Once the tape was encoded, it was loaded into a tape reader or computer for execution. The reader scanned the hole patterns and carried out the corresponding operations. This was a low-level form of programming that demanded deep knowledge of the underlying hardware and was highly error-prone.
>
> Today, punched-tape binary programming is obsolete. Modern computers are programmed with high-level languages and assembly languages that offer far higher levels of abstraction and convenience, and they use electronic memory rather than paper tape to store and execute programs.

## How Do You Become a Prompt Engineer?

As mentioned earlier, becoming a Prompt Engineer doesn't require specialized technical knowledge. As long as you know any human language and have a bit of creativity, this tutorial can help you become a great Prompt Engineer.

You might still feel a little unsure about that—but think about calculators. Calculators made it possible for people to get fast, accurate answers even without knowing how a mathematical formula works or how to derive it. In the same way, AI lets people accomplish complex tasks even without deep expertise in a given field or any coding background at all.

As AI develops and spreads, knowledge barriers will gradually fade, shifting the emphasis toward human creativity and imagination—things AI does not possess. That doesn't mean humans can stop learning, of course; a rich and diverse foundation of knowledge is what fuels stronger creativity and imagination.

As Albert Einstein once said: formulating a problem is often more important than solving one.

That shows why imagination matters more than knowledge. Knowledge is the sum of what human civilization has accumulated so far—vast, yes, yet always finite. Imagination is infinite. Going forward, every individual and every company should break free from repetitive, rigid, tedious, low-efficiency work and put AI tools like ChatGPT to better use. When humans unleash their creativity and imagination to give the right instructions and let AI execute the work, productivity can leap forward exponentially.

## Will AI Make Humans Stupid?

The answer is: no.

On the contrary, AI will make humans smarter and more creative. Freed from mechanical, repetitive tasks, we can focus our minds on deciding what to build and how to guide AI to do better work for us.

Just as calculators let people stop getting bogged down in routine arithmetic and instead use the tool to derive more advanced formulas faster, they didn't rob humanity of mathematical ability—they helped us keep pushing mathematics forward.

If you're curious to read more, check out this article: [The big idea: will AI make us stupid?](https://www.theguardian.com/books/2023/jun/19/the-big-idea-will-ai-make-us-stupid)

## What Do I Need to Prepare?

All you need is a computer or a smartphone. This course mainly uses [ChatGPT](https://chatgpt.com) for teaching and demonstrations, though every method we cover works across other mainstream large language models as well. You can visit any of these official websites directly to practice:

Major international large language models:

- [ChatGPT](https://chatgpt.com)
- [Gemini](https://gemini.google.com)
- [Claude](https://claude.ai)

You can also use excellent Chinese large language models—everything you learn in this course applies to them just the same:

- [Qwen (Qianwen)](https://www.qianwen.com/)
- [Doubao](https://www.doubao.com/)
- [DeepSeek](https://chat.deepseek.com/)
- [Hunyuan](https://hunyuan.tencent.com/)
- [Kimi](https://www.kimi.com/)
- [ERNIE Bot (Wenxin Yiyan)](https://yiyan.baidu.com/)

> Now let's set off on the **Prompt Engineer** journey and open the door to your future! Feel free to share your takeaways or report any issues on [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback).

## Series Table of Contents

1. **Introduction: What Is Prompt Engineering?**
2. [Hello ChatGPT](/tutorials/prompt-engineering/first-conversation/)
3. [What Are Tokens?](/tutorials/prompt-engineering/tokens/)
4. [Probability and Temperature](/tutorials/prompt-engineering/probability-temperature/)
5. [Six Techniques for Better Outputs](/tutorials/prompt-engineering/clear-instructions/)
6. [Structured Prompt Templates and Techniques](/tutorials/prompt-engineering/structured-prompts/)
7. [Getting GPT to Output JSON Data](/tutorials/prompt-engineering/json-output/)
8. [Making Good Use of XML Tags](/tutorials/prompt-engineering/xml-delimiters/)
9. [Chain-of-Thought Prompting: Improving AI Accuracy by Thinking Step by Step](/tutorials/prompt-engineering/complex-tasks/)

> **Stay Connected:** This series is also published at [gptpmt.com](https://gptpmt.com). Follow me on X ([@luffyliux](https://x.com/luffyliux)) to chat about AI and indie development, and check out [LayQ](https://layq.dev), our AI frontend design components and guidelines.

**Next Chapter:** [Hello ChatGPT](/tutorials/prompt-engineering/first-conversation/)
