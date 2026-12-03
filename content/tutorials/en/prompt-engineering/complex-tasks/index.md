---
locale: "en"
title: "Chain-of-Thought Prompting: Improving AI Accuracy by Thinking Step by Step"
seoTitle: "Chain-of-Thought Prompting: Think Step by Step | Luffy Liu"
description: "Through the Kobe Bryant and Michael Jordan example and the classic three-people-three-days-three-buckets riddle, learn Chain-of-Thought (CoT) prompting and how to separate reasoning from final answers with <thinking> and <answer> tags."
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
    label: "Prompt Engineering"
  - id: "task-decomposition"
    label: "Task Decomposition"
draft: false
---

## Let AI Think

When you're facing a complex problem or task and no amount of tweaking your `Prompt` seems to work, asking the AI to think step by step before giving its answer often improves accuracy dramatically.

This technique is called **Chain-of-Thought (CoT) prompting**.

## Why Do We Need to Let AI Think?

Imagine someone suddenly puts you on the spot with a tricky question or complex task. If you jump straight in or blurt out an answer without stopping to think, how well are you going to do? You'll probably get it wrong.

By contrast, if you take a moment to think things through first, you'll almost always perform far better.

The exact same principle applies to large language models.

> One key caveat: for an AI to truly "think," it has to write its reasoning out in the output. Telling the AI to think silently without showing its thinking process is the same as not thinking at all.

## Chain-of-Thought (CoT) Prompting

### How to Think Step by Step

The simplest approach is to add the phrase "**think step by step**" to your Prompt. For example:

**Prompt:**

```text
Are Kobe Bryant and Michael Jordan from the same country? Please think step by step.
```

**ChatGPT:**

```text
Kobe Bryant is from the United States, born in Philadelphia, Pennsylvania, and Michael Jordan is also American, born in Brooklyn, New York. Therefore, Kobe Bryant and Michael Jordan are from the same country—the United States. Both are legendary basketball players who left an indelible mark on the game.
```

### A Trickier Problem

**Prompt:**

```text
Three people drink three buckets of water in three days. How many buckets of water do nine people drink in nine days? Please give your answer directly.
```

Because most modern AI systems already bake chain-of-thought techniques into their system Prompts for problems like this, to properly demonstrate how CoT works we explicitly stop the AI from thinking and tell it to jump straight to the answer.

The AI's answer comes back as: 9 buckets of water—which is clearly wrong.

> For complex reasoning problems like this, models such as GPT-3.5 struggle to get the right answer on their own. Telling it to analyze step by step isn't always enough—we also need to provide a bit of **guidance** at the key steps. It's just like working with a capable intern who can handle almost anything, yet keeps getting stuck on one complicated task even when you tell them to "go think about it." Once you give them a little structured guidance, they figure it out right away.

Let's update our Prompt:

**Prompt:**

```text
Three people drink three buckets of water in three days. How many buckets of water do nine people drink in nine days?

Please think first, then analyze step by step, and finally give the correct answer:

1. First calculate how much water three people drink in one day
2. Calculate how much water one person drinks in one day
3. Combine the results from steps 1 and 2 to calculate how much water nine people drink in nine days
```

With that guidance, even a less powerful model like GPT-3.5 arrives at the right answer (27 buckets of water).

![Three people drink three buckets of water in three days—how many buckets do nine people drink in nine days?](assets/drink_result.png)

## Handling the Thinking Process More Cleanly

To make it easier to separate the AI's step-by-step reasoning from its final answer, we can use XML tags such as `<thinking>` and `<answer>`. In your Prompt, simply instruct the AI to put its reasoning inside `<thinking>` tags and its final answer inside `<answer>` tags.

Here is an example Prompt using this pattern:

**Prompt:**

```text
[Rest of the Prompt] Before answering the question, think step by step inside <thinking></thinking> tags. Then provide your final answer inside <answer></answer> tags.
```

The AI's output will look roughly like this:

**ChatGPT:**

```text
<thinking>
[Step-by-step reasoning through the problem]
</thinking>

<answer>[Final answer]</answer>
```

That way, whenever we need to process the response programmatically, we can easily extract the contents of `<answer></answer>` while hiding the `<thinking></thinking>` process from end users or other viewers.

> This series is also published at [gptpmt.com](https://gptpmt.com). Feel free to share your takeaways or report issues on [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback), follow me on X ([@luffyliux](https://x.com/luffyliux)), and check out [LayQ](https://layq.dev).

**Previous Chapter:** [Making Good Use of XML Tags](/tutorials/prompt-engineering/xml-delimiters/)

**Back to Introduction:** [What Is Prompt Engineering?](/tutorials/prompt-engineering/)
