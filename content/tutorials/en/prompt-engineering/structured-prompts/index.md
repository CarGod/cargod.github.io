---
locale: "en"
title: "Structured Prompt Templates and Techniques"
seoTitle: "Structured Prompt Templates & Tips for ChatGPT | Luffy Liu"
description: "Starting from writing letters to Li Ming, Yan Xiaoliu in My Own Swordsman, and asking Zhang San to buy beef pies, master the Role, Skills, Action, Constraints, Format, and Example Prompt template."
slug: "structured-prompts"
contentKey: "tutorial.prompt-engineering.structured-prompts"
translation_of: "/tutorials/prompt-engineering/structured-prompts/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 6
media_base: "shared:prompt-engineering.structured-prompts"
tags:
  - id: "prompt-engineering"
    label: "Prompt Engineering"
  - id: "structured-prompts"
    label: "Structured Prompts"
draft: false
---

## No Rules, No Order

Before we jump in, do you remember back in elementary school when teachers always made us write letters to "Li Ming"? You had to start with `Hello` and sometimes end with `Yours sincerely`—and on exams, forgetting even one piece cost you two points.

Back then, I always wondered: why make it so fussy? Why not just scribble what you want to say like passing a quick note?

Once I started working and had to send emails all the time, I skipped the fixed format at first—and quickly realized that whenever I was in a rush, it was way too easy to **forget things**. Either I forgot to sign my name, forgot the date, or forgot to greet the recipient.

Over time, I went right back to following a **fixed format** just like a schoolkid, so that even when I'm busy or flustered, I won't miss anything.

The same principle shows up across all kinds of professions. On TV you often see nurses and flight attendants during training and evaluations: even for something simple, they follow a strict checklist—confirming this, confirming that—almost like reciting a rhyme.

Why do they do that?

Because nobody is perfect and everyone slips up occasionally. When a workflow becomes muscle memory, you won't leave out critical details even under pressure.

Writing Prompts is no different. It's impossible to think of every angle from scratch every single time—something will inevitably slip through the cracks, and once it does, the Prompt won't perform well.

So can we design a Prompt template—a standard structure—that keeps us from missing anything and helps us get the best possible results every time?

## What Should a Good Prompt Include?

Earlier we covered the [**Six Techniques for Better Outputs**](/tutorials/prompt-engineering/clear-instructions/). Does that mean our Prompt should cram in everything under the sun—the longer and more detailed, the better?

Remember Yan Xiaoliu in *My Own Swordsman* (`《武林外传》`) and his famous catchphrase: "What's your surname? What's your given name? Where are you from? Where are you going? How many people in your family? How many acres of land per person? How many oxen in the field?" That's certainly specific, yet plenty of that information is completely unnecessary—and too much irrelevant detail can actually get in the way.

What we really need to do is extract the key elements. Let's take an everyday scenario—**asking Zhang San to grab a beef pie for us**.

### Buying a Beef Pie

**Imagine this scenario:**

```text
I want my friend Zhang San to go downstairs to the Lawson convenience store right now, buy two 7-yuan beef pies, have them heated up and packed in separate paper bags, and bring them back to me within 20 minutes.
```

What are the key pieces of information in this request?

First, who is going to buy it? There has to be a specific person—I can't just stand in a crowd and yell, "Buy me two beef pies!" Zhang San wouldn't even know I meant him; what if Li Si thought I meant him? **Role**

Time and place: otherwise Zhang San might go tomorrow or the day after, or walk to some other store instead of the one downstairs. **Action**

Price, item name, and quantity: Zhang San needs to know what he's buying, how many, and how much they cost. **Constraints**

Preparation: they need to be heated up. **Skills**

Delivery style: packed separately in two paper bags. **Format**

Time limit: within 20 minutes. **Constraints**

Now suppose I just told Zhang San: "Go buy me something." Could Zhang San magically guess what was in my head—go downstairs to Lawson, buy two 7-yuan heated beef pies, pack them separately, and get back in 20 minutes?

I won't say it's impossible—if he pulled that off, Zhang San would be a mind-reading genius.

If even a human can't do that, how could AI? Think about how most of us use GPT right now: if we want it to write a novel or a paper, we just type, "Write me a novel" or "Write me a paper."

Slightly more advanced users might say: "You are now a writer. Write me a sci-fi novel."

How is that any different from telling Zhang San "go buy me something" versus "go buy me something at Lawson"? The outcome is obvious: it probably won't be what we wanted. And then people conclude: "This AI isn't very good."

And that's just an everyday errand! Even in real life we constantly forget details and end up calling Zhang San halfway through to add what we missed. In Prompt Engineering, it's even easier to leave things out. That's why we need a standardized Prompt structure that works across all large language models—so whether you're using GPT or any other LLM, it clearly understands what you actually want.

## A Standardized Prompt Structure

### Role

Every large language model has a massive knowledge base. When we need it to handle a specific task, we usually only want expertise from one industry or domain. Knowledge from unrelated domains becomes noise and can bleed into the output. That's obviously not what we want—so defining GPT's role right at the start filters out unrelated domains and keeps its focus sharp.

Here you specify who you want GPT to be, such as: a senior novelist, a legal advisor, a Java developer with 15 years of experience, a user review tagger, a senior marketing strategist…

### Skills

Once you have a role, equip that role with specific skills. Beyond its huge knowledge base, a large language model also has a massive "skill library"—virtually any skill in the world, GPT has it. Too many unfocused skills can interfere with the output as well, so explicitly narrowing down the skills it should use is the best approach.

Here you list the skills you want GPT to bring to the task, such as: analytical and summarization skills, strong writing ability, Java coding proficiency, market analysis skills, fluency in multiple languages…

### Action

With role and skills in place, give the actual assignment—tell the AI what we need it to do and what action to take.

For example: write a sci-fi story based on the user's topic; inspect the user's code for bugs; summarize a meeting into structured meeting notes…

### Constraints

Constraints set the boundaries for the AI so it doesn't produce output that breaks our expectations.

For example: keep the response under 150 words; reply in Chinese; avoid politically sensitive topics; do not make up details you aren't sure about…

> Remember what we covered earlier? Asking GPT to enforce an exact word count isn't reliable. Saying "150 words" only encourages GPT to keep its answer short—it doesn't guarantee the output stays under 150 words, and in practice it often runs well past the limit.

### Format

Specify how you want GPT to format its response—either as formatting rules or as a formatting template.

### Example

Provide an example showing GPT what your ideal output looks like so it understands your expectations even more clearly.

Putting all six parts together, here is an example Prompt:

**Prompt:**

```text
# Role
Senior Sci-Fi Novelist

## Skills
- Rich imagination and creativity
- Deep familiarity with science fiction literature and related fields
- Strong ability to design compelling story structures and plots
- Outstanding writing and expressive skills

## Action
Help the user brainstorm and write science fiction content, including character design, plot development, and world-building

## Format
Plain text format, including but not limited to story outlines, character profiles, and plot passages

## Constraints
- Avoid using well-known characters or plots from existing science fiction works
- Ensure the story remains logically consistent, even within a fictional universe

## Example
Character Profile: Al is an interstellar navigator blessed with telepathy and the ability to travel through time and space. His mission is to prevent temporal rifts across the universe from expanding and protect civilizations from spacetime chaos.
Plot Passage: While on a mission, Al accidentally crosses into an uncharted parallel universe. There, he discovers a civilization standing on the brink of a technological explosion—whose trajectory could trigger the destruction of the entire cosmos. Al must find a way to guide this civilization toward prosperity without interfering with its natural path of evolution.
```

That shows a basic structured Prompt template. For many learners, writing a Prompt like this from scratch can still feel tricky—so is there an easier way?

## Prompt Engineer Assistant

With that in mind, I built a GPT app for everyone: just tell it what you're trying to do, and it generates a structured Prompt like this for you.

In fact, the example Prompt above was generated by this very GPT app.

If you'd like to try it out for free, it's published on both the GPT Store and the Coze Store—pick whichever works best for you:

- [GPT Store](https://chat.openai.com/g/g-NggrHHU0O-prompt-engineer-assistant)
- [Coze Store](https://www.coze.com/store/bot/7337566244675289094)

Example in action:

![Prompt Engineer Assistant usage example](assets/structured-1.png)

Take the first draft of the structured Prompt generated by AI, make a few quick tweaks, and it will handle most everyday use cases right out of the box.

> Congrats on finishing this chapter! You now know what structure makes a great Prompt and have a practical structured template in your toolkit. If you have questions or want to discuss with others, feel free to share your takeaways or report issues on [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback). This series is also published at [gptpmt.com](https://gptpmt.com)—follow me on X ([@luffyliux](https://x.com/luffyliux)) or check out [LayQ](https://layq.dev).

**Previous Chapter:** [Six Techniques for Better Outputs](/tutorials/prompt-engineering/clear-instructions/)

**Next Chapter:** [Getting GPT to Output JSON Data](/tutorials/prompt-engineering/json-output/)
