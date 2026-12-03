---
locale: "en"
title: "Probability and Temperature"
seoTitle: "Probability & Temperature in ChatGPT | Luffy Liu"
description: "Through 3500^20, step-by-step prediction for I love, and two runs of The Little Prince, understand how LLMs sample tokens by probability and how the temperature parameter works."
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
    label: "Prompt Engineering"
  - id: "model-sampling"
    label: "Model Sampling"
draft: false
---

## Quick Review

In the previous lesson we covered ChatGPT's Tokens and Token IDs. Just like when we were kids learning to talk—our teachers always started with the most basic words and characters, and only after building up enough vocabulary did we learn how to assemble sentences.

During training, ChatGPT uses the BPE algorithm to break huge amounts of text into basic pieces ("tokens"), each with its own unique ID.

If any of that still feels fuzzy, feel free to revisit the [previous chapter](/tutorials/prompt-engineering/tokens/).

## How Are Sentences Generated?

Now ChatGPT has plenty of tokens—but how does it actually string them together into sentences?

Think about how humans talk. When I want to say I like something, I say:

**Luffy:**

```text
I like gptpmt
```

That looks completely effortless and natural, yet for a computer it's staggeringly complex. Take Chinese as an example: there are around 3,500 commonly used characters. Just combining two of them gives `3500^2` (12.25 million) possibilities. Even a short 20-character sentence yields `3500^20` possible combinations—a number that looks like this:

**Result of 3500 to the 20th power:**

```text
76095835015880585670471191406250000000000000000000000000000000000000000
```

And that's only a 20-character sentence! Scale that up to a paragraph of a few hundred characters or an article of a few thousand, and the number becomes unimaginable—an astronomical figure greater than all the grains of sand on Earth.

There is no way a computer could memorize and understand every possible sentence or phrase. So how do we get a computer to answer our questions accurately?

That stumped researchers for a long time, and GPT solved it with a remarkably clever and simple idea.

Remember what we talked about in the last chapter—how humans speak one word or one phrase at a time?

After splitting massive text datasets into tokens with BPE, ChatGPT trains its model to learn the probability of each token appearing in different contexts. When we send a sentence to ChatGPT, it asks its own model: given this text so far, what should the next token be?

For example:

**Prompt:**

```text
I love
```

Internally, ChatGPT feeds `I love` into its model and gets back a list of candidate tokens. Since this is English, each token might conveniently be a whole English word:

**Next candidate tokens for `I love`:**

```text
"you" - probability approx. 0.15
"it" - probability approx. 0.08
"him" - probability approx. 0.06
"her" - probability approx. 0.05
"this" - probability approx. 0.04
```

ChatGPT randomly picks a token—say it picks `you`. The text becomes `I love you`. Next, ChatGPT feeds `I love you` back into its model and gets another list of candidate tokens:

**Next candidate tokens for `I love you`:**

```text
"too" - probability approx. 0.20
"so" - probability approx. 0.10
"more" - probability approx. 0.08
"very" - probability approx. 0.06
"always" - probability approx. 0.05
```

Suppose it picks `too` and keeps going:

**Next candidate tokens for `I love you too`:**

```text
"." - probability approx. 0.40
"!" - probability approx. 0.10
"," - probability approx. 0.08
"?" - probability approx. 0.05
"..." - probability approx. 0.04
```

Suppose it picks `.` and continues:

**Next candidate tokens for `I love you too.`:**

```text
"<eos>" - special token indicating end of sentence, probability approx. 0.80
"!" - probability approx. 0.05
"?" - probability approx. 0.04
"," - probability approx. 0.03
"..." - probability approx. 0.02
```

Once it picks `<eos>`, ChatGPT returns the finished sentence to us: `I love you too.`

This whole loop is ChatGPT's internal generation process. No matter what Prompt we send, ChatGPT matches and generates one token after another until it delivers a complete reply.

**ChatGPT's internal step-by-step process:**

```text
I love
I love you
I love you too
I love you too.
<eos>
```

We don't see these hidden steps—we only see the final output `I love you too.`—but it's crucial to know this is what's happening underneath.

## Temperature

Here's an interesting hypothesis: does ChatGPT always pick the single highest-probability token every time?

Let's test it.

**Prompt:**

```text
Once upon a time, there was a little prince
```

**ChatGPT:**

```text
Once upon a time, there was a little prince who lived on a distant planet. The planet was very small, with only a single rose and a volcano on it.

The little prince cherished his rose deeply, while the flower showed him a proud and delicate temperament. Yet the little prince felt lonely and longed to explore a wider world, so he left his planet behind.

He set out on an adventure, meeting all kinds of strange and fascinating creatures along the way, including a fox and a kind-hearted pilot. Through his time with them, the little prince learned vital lessons about friendship, love, and responsibility.

On his journey, the little prince arrived on Earth, where he met many different kinds of people, including a conceited king, a greedy businessman, and a man obsessed with power. These encounters left the little prince bewildered and saddened by human behavior.

In the end, the little prince came to understand what truly mattered and longed to return to his own planet to reunite with his rose. He realized that what is truly important isn't material wealth on the outside, but purity of heart and genuine affection.

The story of the little prince conveys themes of growth, human nature, and love in the form of a fable. It reminds us to listen to our inner voice, treasure sincere relationships, and never lose sight of our true purpose while chasing material riches. To this day, the story remains beloved by readers everywhere, offering timeless insights into life and humanity.
```

![ChatGPT's first continuation of "Once upon a time, there was a little prince"](assets/basics_probability1.png)

As you can see, ChatGPT generated a full story. Now, what happens if we send it the exact same Prompt again?

To make sure the previous conversation doesn't influence the test, we need to **open a brand-new** ChatGPT chat window.

**Prompt:**

```text
Once upon a time, there was a little prince
```

**ChatGPT:**

```text
Once upon a time, there was a little prince who came from a distant planet. His planet was tiny, home only to a single rose and a few curious little creatures to keep him company.

Growing restless on his planet, the little prince longed for adventure and new experiences. So he decided to leave home and explore the mysteries of the universe.

He traveled from one unfamiliar planet to another, encountering all sorts of people and things. He met an arrogant king, a greedy businessman, a self-important geographer, and a tippler.

Yet what the little prince treasured most was a fox he met on a small asteroid. He and the fox became friends, and he learned profound life wisdom from it. The fox told the little prince that one sees clearly only with the heart, and that it is the deep emotional bond you build with someone that makes them truly unique.

On Earth, the little prince also met a pilot, and the two became close friends. The pilot helped the little prince repair his ship and shared many stories and reflections about humankind.

Ultimately, the little prince decided to return to his own planet and reunite with his one and only rose. He understood that family and friendship were what mattered most to him.

The story of the little prince teaches us to cherish the people and things around us and experience life's beauty with our hearts rather than endlessly chasing material wealth. His adventures helped him grow and invite us to reflect on the meaning and value of human existence.
```

![ChatGPT's second continuation of "Once upon a time, there was a little prince"](assets/basics_probability2.png)

Look closely: while the two outputs start out fairly similar, they soon branch off in different directions. If ChatGPT truly picked the highest-probability token by default every single time, we would get the exact same output on every run.

So there's only one conclusion: ChatGPT doesn't mechanically lock onto the highest-probability token—it samples randomly according to the probabilities.

We can confirm this directly in OpenAI's official documentation:

### Why Are Model Outputs Inconsistent?

![OpenAI official docs: Why are model outputs inconsistent?](assets/basics_probability3.png)

The documentation mentions an intriguing parameter called `temperature`.

[Official Docs: Why are model outputs inconsistent? (migrated to Text generation)](https://platform.openai.com/docs/guides/text)

### What Does Temperature Do?

![OpenAI official docs: How the temperature parameter affects output](assets/basics_probability4.png)

[Official Docs: Understanding tokens and probabilities (migrated to Chat API Reference)](https://platform.openai.com/docs/api-reference/chat/create)

As you can see, `temperature` controls how varied the results are. The higher the `temperature`, the more diverse the outputs; the lower the `temperature`, the narrower and more predictable they become.

When we want ChatGPT to consistently give the closest, highest-probability match, we can set `temperature` to `0`. That will very likely select the highest-probability tokens, so sending the same Prompt multiple times will almost always yield the same result.

When we want more variety—such as writing copy or brainstorming creative ideas—we can set `temperature` to `0.7` or `0.8` for greater creativity.

### How Do You Adjust Temperature?

The range for `temperature` is **0~2**, and `0.7` is a common default recommendation. Once `temperature` goes above `1`, the output turns wildly random and becomes nearly unusable.

If you're using the ChatGPT web app, it defaults to a relatively creative temperature setting (the exact value isn't officially disclosed), which is why web chats feel quite imaginative. Unfortunately, you can't tweak that setting in the web interface—`temperature` is an API parameter you pass when calling OpenAI's API.

If you're not a developer, **don't worry**—understanding how this works will still help you use ChatGPT much more effectively to solve real problems. And if you are a developer already calling OpenAI's API, try experimenting with different `temperature` values; it may noticeably improve your results.

> Congrats on finishing this chapter! Feel free to share your takeaways or report issues on [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback). This series is also published at [gptpmt.com](https://gptpmt.com)—follow me on X ([@luffyliux](https://x.com/luffyliux)) or check out [LayQ](https://layq.dev).

**Previous Chapter:** [What Are Tokens?](/tutorials/prompt-engineering/tokens/)

**Next Chapter:** [Six Techniques for Better Outputs](/tutorials/prompt-engineering/clear-instructions/)
