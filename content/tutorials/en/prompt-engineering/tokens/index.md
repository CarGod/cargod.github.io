---
locale: "en"
title: "What Are Tokens?"
seoTitle: "What Are Tokens? How ChatGPT Tokenizes Text | Luffy Liu"
description: "Starting from how humans speak and complete sentences, learn how tokens, Byte Pair Encoding (BPE), UTF-8 Chinese character splitting, and Token IDs work inside ChatGPT."
slug: "tokens"
contentKey: "tutorial.prompt-engineering.tokens"
translation_of: "/tutorials/prompt-engineering/tokens/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 3
media_base: "shared:prompt-engineering.tokens"
tags:
  - id: "prompt-engineering"
    label: "Prompt Engineering"
  - id: "tokens"
    label: "Tokens"
draft: false
---

## What Happened?

When we send a Prompt to ChatGPT, what actually happens behind the scenes? How does it produce an answer? And why is the answer different every time?

**Prompt:**

```text
Hello, ChatGPT.
```

**ChatGPT:**

```text
Hello! How can I assist you today?
```

To answer those questions, we have to talk about two crucial concepts behind GPT: tokens and probability.

### How Do Humans Think?

For a moment, set everything else aside and think with me about one question: **How do humans speak?**

Let's start with an example. Here is a short opening (3 words):

```text
If you suddenly
```

Now suppose I ask you to extend this phrase into a 7-word sentence. How would you do it?

Take a moment to **think** about it…

Then type your answer on your screen or write it down on paper.

Imagine we have two friends, Zhang San and Li Si, and they each give their own answer:

**Zhang San:**

```text
If you suddenly let out a sneeze
```

**Li Si:**

```text
If you suddenly turned into a cat
```

Notice that both answers meet my requirement—turning `If you suddenly` into a 7-word sentence—yet they are completely different.

Why?

Because of **randomness**. When humans speak or write, there's a thinking process happening under the hood: we always think piece by piece, one word or one phrase at a time.

#### Tokens

`When / I was / writing / this / sentence, / I / was also / thinking / one / word / at a time.`

`When / I / was writing / this sentence, / I was also / thinking / one word / at a time.`

I typed the exact same sentence twice without trying to force my thoughts—I simply dropped in a slash `/` whenever my mind paused for a split second. As you can see, the pauses landed in different places the two times.

You can think of each chunk before a slash as a **token**. Every time we think ahead, we look at what we have so far and figure out which token should come next. Naturally, that depends on our own pool of knowledge, because every token comes from what we already know. If we've never seen or heard a word before, there is no way we'll think of using it.

And that whole process carries a lot of randomness.

#### Randomness

Suppose we ask Zhang San to complete the exact same phrase again, telling him to forget his previous answer and just write whatever pops into his head. He might write:

**Zhang San:**

```text
If you suddenly showed up right here
```

Zhang San came up with a different answer—though of course, he might just as easily have repeated his earlier one. We aren't Zhang San, so we can't predict what he'll pick. The outcome is "random"; even he doesn't know what he'll say until he says it.

One thing is certain, though: Zhang San can only speak from his own **knowledge base**. If something isn't in his knowledge base, he'll probably just **make something up**.

#### How Humans Speak

So we can break the human speaking process down into three steps:

1. Having a large enough knowledge base—at minimum, knowing a set of words and sentences (deep in our brains, those words and sentences are broken down into chunks—tokens—ready to be used).
2. Seeing the beginning of a sentence and searching our brain to figure out which token fits best right after it.
3. Since many tokens could fit, picking one **"based on our mood"** (in other words, picking one at random).

Pause for a second and ask yourself: does that feel like how your mind works?

While you're at it, try these three quick exercises—again, write them on paper or type them on your screen.

> Go ahead and give them a try, and pay close attention to how your brain thinks as you do.

Expand this opening to 15 words (count punctuation if you like, just notice how each chunk arrives):

```text
My hometown is right
```

Complete the sentence below:

```text
Today on gptpmt I ...
```

Make a sentence using the following pattern:

```text
Because ... therefore ...
```

Great! Now you completely understand ChatGPT's "pattern."

Yes—this is how ChatGPT works, too.

ChatGPT calls each of those individual pieces of text it understands a **token**.

> A quick bit of English grammar: plural takes an "s," so it's one token, two tokens.

## How ChatGPT Works

### Token

Go back to the sentence we typed earlier: `When / I was / writing / this / sentence, / I / was also / thinking / one / word / at a time.`

Where do those pauses come from? Why do we group words that way?

Because our brains automatically chunk language based on what we've encountered before. Once we learn an idiom or familiar expression, we tend to say it all in one go; with a longer sentence, we often speak one chunk and think up the next as we go.

GPT does the same thing. As we know, GPT is a model trained on massive amounts of data, and because it's a language model, all of that training data is text. When GPT takes in text, just like a human, it breaks paragraphs and sentences down into standalone pieces—the smallest units of language it works with.

GPT calls that smallest unit a token. Every human language has its own basic units—words in English, individual characters in Chinese, and so on.

Of course, GPT has its own special logic for splitting text into tokens. Because it has to handle nearly every language in the world, and every language writes differently, it needs a more advanced, machine-friendly splitting method rather than naively treating every English word or every Chinese character as a single token.

#### How Does ChatGPT Split Text into Tokens?

Let's look at OpenAI's official tool for inspecting tokenization: [OpenAI Tokenizer](https://platform.openai.com/tokenizer)

![ChatGPT tokenization - English example](assets/basics_token1.png)

We entered an English sentence: `I love GPT pmt.`

It contains the letter `I`, spaces, words, and a period `.`.

The result shows 15 characters in total (every letter, space, and `.` counts as 1 character—exactly 15) and 7 tokens. Look closely at how surprisingly it splits the text: it doesn't just make every word or every single letter a token. Instead, it follows a logic that looks quite intricate at first glance.

You get a single-letter token like `I`, a word with a leading space like ` love`, a single letter with a leading space like ` G`, a two-letter pair like `PT`, and a standalone `.`.

Why does it do that?

Digging all the way into the math would take a long detour, and if you don't have an algorithms background it can be a bit dense.

**Just for background—no worries if this part feels technical:**

```text
GPT uses an algorithm called Byte Pair Encoding (BPE) to split text into tokens, turning the most common characters or character combinations in text into standalone tokens.

Note that BPE is not purely character-based; it performs subword segmentation based on frequency. It builds its vocabulary by repeatedly merging frequently occurring characters or character combinations. Along the way, characters merge into larger units so that complex words and phrases can be represented efficiently.
```

In plain English: just like a human, GPT splits the text it sees into minimal units based on how frequently they appear. Those minimal units are tokens, and the algorithm doing the splitting is BPE.

If you're curious to go deeper, check out Wikipedia's page on [Byte pair encoding](https://en.wikipedia.org/wiki/Byte_pair_encoding).

Congratulations—you now understand the core mechanism behind GPT.

However…

#### ChatGPT Out of Its Element

Don't celebrate just yet. We've run into a slightly trickier question: how does it handle Chinese?

You might think: "That's easy—surely it splits Chinese one character or one word at a time."

Is that really true?

Think back to how `GPT` got chopped in half into `G` and `PT`. How on earth could you chop a Chinese character in half?

And if you actually did split it in half, could we even recognize the character anymore? Take the character `爱` ("love"), for example.

Let's translate `I love GPT pmt.` directly into Chinese (`我爱 GPT pmt。`) and run it through ChatGPT's tokenizer to see what happens:

![ChatGPT tokenization - Chinese example](assets/basics_token2.png)

The result shows 11 characters: every Chinese character, letter, space, and punctuation mark counts as one character—exactly 11.

There are 10 tokens—wait, why do some of the pieces at the bottom show up as diamond question marks that don't look readable at all?

Remember our joke earlier about "splitting a Chinese character in half"? GPT literally **did** split Chinese characters apart.

That sounds impossible at first—you obviously can't physically slice a Chinese character in two. But once you convert a Chinese character into another representation, such as UTF-8 bytes, you *can* split it.

The section below is just for background:

> The following explanation comes from ChatGPT:
>
> To understand how Chinese characters behave under BPE tokenization, it helps to know a bit about character encoding. On a computer, Chinese characters are typically represented in Unicode and stored using UTF-8 encoding. UTF-8 is a variable-length encoding, meaning different characters take different numbers of bytes. Common ASCII characters take 1 byte; certain special Latin letters take 2 bytes; most Chinese characters take 3 bytes in UTF-8.
>
> Suppose we have the Chinese character `家` ("home"). Its UTF-8 encoding is `E5 AE B6`—3 bytes. When BPE tokenizes this character, if `家` itself isn't in the BPE vocabulary, but parts of those 3 bytes are, `家` can get split into multiple pieces. For instance, it might split into two tokens: the first covering the first two UTF-8 bytes `E5 AE`, and the second covering the last byte `B6`. That's why Chinese characters can look "garbled" when displayed as individual BPE tokens.
>
> In practice, during GPT-2 and GPT-3 training, the vocabulary was learned by running BPE over massive multilingual datasets that included Chinese, so many common Chinese characters appear in the vocabulary directly and avoid being split across bytes. Still, characters that appeared less often in the training data can end up split.
>
> In short, a Chinese character gets split during BPE tokenization when:
>
> 1. The character itself is not in the vocabulary; and
> 2. Its UTF-8 bytes can be broken into pieces that are in the vocabulary. That can make a single Chinese character show up as unreadable tokens to human eyes, yet to the model those tokens still carry full meaning because they decode cleanly back into the original character.
>
> Further reading: [UTF-8 Encoding](https://zh.wikipedia.org/wiki/UTF-8)

Put simply: Chinese characters get "split apart," and not even into the same number of pieces every time.

The character `我` ("I") gets split into 2 tokens:

![The Chinese character "我" split into 2 tokens](assets/basics_token3.png)

The character `爱` ("love") gets split into 3 tokens:

![The Chinese character "爱" split into 3 tokens](assets/basics_token4.png)

> Notice that for the exact same meaning, English took 7 tokens while Chinese took 10 tokens. Using Chinese consumes more tokens (we'll come back to this point later).

### Token IDs

One more thing worth knowing: after ChatGPT splits text into tokens, it assigns every token a unique **numeric ID**—just like an ID card—so you can look up the exact token from its number.

Let's look at the Token ID for every token in **我爱 GPT pmt。**:

![Token IDs for "我爱 GPT pmt。"](assets/basics_token5.png)

There are 10 numbers in total. Based on what we just saw, the first two numbers, `22755, 239`, should correspond to `我`:

![Token IDs corresponding to the character "我"](assets/basics_token6.png)

Sure enough!

Congratulations—you've truly grasped GPT's most fundamental concepts: Tokens and Token IDs. You now understand how GPT works under the hood, and that foundation will be essential for the rest of this course.

> Congrats on finishing this chapter! Feel free to share your takeaways or report issues on [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback). This series is also published at [gptpmt.com](https://gptpmt.com)—follow me on X ([@luffyliux](https://x.com/luffyliux)) or check out [LayQ](https://layq.dev).

**Previous Chapter:** [Hello ChatGPT](/tutorials/prompt-engineering/first-conversation/)

**Next Chapter:** [Probability and Temperature](/tutorials/prompt-engineering/probability-temperature/)
