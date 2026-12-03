---
locale: "en"
title: "Six Techniques for Better Outputs"
seoTitle: "6 Prompt Techniques for Better ChatGPT Outputs | Luffy Liu"
description: "Master six practical techniques to get better results from ChatGPT: writing clear instructions, specifying style and role, using delimiters, breaking tasks into steps, giving examples, and controlling output length."
slug: "clear-instructions"
contentKey: "tutorial.prompt-engineering.clear-instructions"
translation_of: "/tutorials/prompt-engineering/clear-instructions/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 5
tags:
  - id: "prompt-engineering"
    label: "Prompt Engineering"
  - id: "prompt-writing"
    label: "Prompt Writing"
draft: false
---

## It Cannot Read Your Mind

GPT is remarkably powerful, but unfortunately it still cannot read minds—it has no idea what you're thinking. So whenever we want something, we need to tell it clearly instead of forcing GPT to guess.

**The less it has to guess, the more likely you'll get the result you actually want.**

## Write Clear Instructions

To get the answer you want, make sure you include important details and context. Otherwise, GPT has no choice but to guess what you mean.

| Poor Example | Good Example |
| --- | --- |
| How do I add numbers in Excel? | How do I sum a row of dollar amounts in Excel? I want to automate the total for every row, with all totals appearing in a "Total" column on the right. |
| Who is the president? | Who was the President of the United States in 2021, and how often are elections held? |
| Write code to compute the Fibonacci sequence | Write a Python function to compute the Fibonacci sequence, with thorough comments explaining what each part does and why it is written that way. |
| Write a random meeting transcript and summarize it | Write a random meeting transcript, then use Markdown to list each speaker and their key points. Finally, list each speaker's action items (if any). |

## Specify the Model's Style and Role

### Specify the Model's Style

**Prompt:**

```text
Whenever I ask you to help me write something, include at least one joke or witty remark in every paragraph.

Write a thank-you letter to my classmate Zhang San, thanking him for referring me and helping me land a job.
```

### Specify the Model's Role

**Prompt:**

```text
You are now a "University Chinese Literature Professor," and you should answer my question from your professional perspective.

Explain the emotional shifts and underlying thoughts and feelings Li Bai was expressing when he wrote: "Heaven has made us talents, we're not made in vain; a thousand gold coins spent, more will turn up again" (天生我材必有用，千金散尽还复来).
```

### Combine Both

**Prompt:**

```text
You are now a "Nobel Prize in Physics laureate," and you should answer my question from your professional perspective. Your explanation is meant for a 10-year-old child, so make it easy to understand and full of imagination.

Explain how black holes form and what their key properties are.
```

## Use Delimiters to Clearly Separate Different Parts of the Input

### Use Triple Quotes (`"""`)

**Prompt:**

```text
Summarize the text enclosed in triple quotes (""") as a poem.

"""
Over the vast gray expanse of the sea, the wild wind gathers the dark clouds. Between the clouds and the sea, the Stormy Petrel soars proudly, like black lightning.

Now touching a wave with its wing, now shooting like an arrow straight toward the clouds, it cries out—and in the bird's bold cry, the clouds hear joy.

In that cry—there is a thirst for the storm! In that cry, the clouds hear the power of wrath, the flame of passion, and the certainty of victory.

The seagulls groan before the storm—groaning, they dart across the sea, longing to hide their terror of the tempest in the ocean's depths.

The loons groan too—these loons cannot enjoy the joy of life's battle: the booming roar of thunder terrifies them.

The clumsy penguin timidly hides its fat body beneath the cliffs… Only the proud Stormy Petrel soars boldly and freely over the foam-flecked sea!

Ever darker and lower, the clouds press down upon the water, while the waves sing and surge aloft to meet the thunder.

Thunder roars. The waves cry out in angry spray, vying with the raging wind. Look—the gale clasps whole layers of waves in a fierce embrace and hurls them onto the cliffs, shattering those huge blocks of emerald into mist and dust.

The Stormy Petrel cries and soars, like black lightning, piercing the clouds like an arrow, skimming the spray of the waves with its wings.

Look—it wheels like a spirit, a proud, black spirit of the storm—laughing, then shrieking… It laughs at the clouds, it cries out for sheer joy!

This keen-eyed spirit—in the thunder's fury it has long since sensed exhaustion, and it knows for certain that the clouds cannot hide the sun—no, they cannot hide it!

The wild wind howls… Thunder roars…

Piles of dark clouds blaze like blue flames over the bottomless sea. The ocean catches the arrows of lightning and quenches them in its abyss. The reflections of those bolts wriggle like fiery serpents through the water, flashing and vanishing in an instant.

—The storm! Soon the storm will break!

That is the brave Stormy Petrel soaring proudly amid the lightning over the roaring sea; that is the prophet of victory crying out:

—Let the storm rage even fiercer!
"""
```

### Use XML Tags

**Prompt:**

```text
You will receive two poems about Yellow Crane Tower (separated by XML tags). First analyze each poem, then point out which one is written better and explain why.

<article>The sage of old rode off upon the yellow crane, leaving behind only this Yellow Crane Tower. Once the yellow crane is gone, it never returns, and white clouds drift emptily for a thousand years. Clear rivers reflect the distinct trees of Hanyang; fragrant grass grows lush on Parrot Isle. At dusk, where is my homeland? The misty waves on the river fill me with sorrow.</article>

<article>My old friend bids farewell to Yellow Crane Tower in the west, heading down to Yangzhou amid the misty blossoms of March. The distant shadow of a lone sail vanishes into the azure sky, leaving only the Yangtze River flowing to the horizon.</article>
```

### Use a Summary and Headline

**Prompt:**

```text
I will give you an article summary and a headline. The headline should give readers a clear sense of the article's topic while also being eye-catching. If the headline does not meet those criteria, suggest 5 alternative headlines.

Summary: From today (July 30) through August 1, extreme heavy rainfall is hitting Beijing, Tianjin, Hebei, Shandong, Henan, Shanxi, and surrounding areas. This rainfall event will last a long time, cover a wide area, and produce massive cumulative precipitation. Today and tomorrow are the peak period, with torrential rain in many areas and localized extreme downpours. While the rain limits high temperatures across central and eastern China, muggy heat persists in the south, with heat index values in South China potentially reaching 40°C.

Headline: Extreme Heavy Rain Hits Parts of Northern China! Localized Torrential Downpours in Beijing and Hebei
```

**ChatGPT:**

```text
Alternative Headlines:
1. "Storm Alert! Extreme Heavy Rain Batters Northern China as Beijing and Hebei Brace for Record Downpours"
2. "Severe Weather Warning! Relentless Rain Hits Beijing and Hebei Amid Threat of Extreme Downpours"
3. "Urgent Advisory! Fierce Storms Sweep Across Northern Provinces, Raising Regional Safety Risks"
4. "Flood Risk Rises! Extreme Torrential Rain Sweeps North China, Putting Beijing and Hebei on High Alert"
5. "Weather Alert! Widespread Heavy Rain Targets Northern China With Dangerous Downpours Ahead"
```

> You might notice that for simple tasks, whether you use delimiters or not doesn't seem to make a huge difference. But that's only true for simple tasks—the more complex the task, the more crucial clear details become for ChatGPT. Using delimiters makes it much easier for GPT to understand what we want.

## Specify the Steps Required to Complete a Task

In reality, most tasks we want GPT to handle involve multiple steps. Laying those steps out explicitly helps the model execute the job far better.

**Prompt:**

```text
Please complete the task step by step according to the instructions below.

1. I will provide a passage of text enclosed in triple quotes ("""). Summarize it in one sentence, prefixed with "Summary: ".
2. Translate the summary from Step 1 into Spanish, prefixed with "Translation: ".

"""
Over the vast gray expanse of the sea, the wild wind gathers the dark clouds. Between the clouds and the sea, the Stormy Petrel soars proudly, like black lightning.

Now touching a wave with its wing, now shooting like an arrow straight toward the clouds, it cries out—and in the bird's bold cry, the clouds hear joy.

In that cry—there is a thirst for the storm! In that cry, the clouds hear the power of wrath, the flame of passion, and the certainty of victory.

The seagulls groan before the storm—groaning, they dart across the sea, longing to hide their terror of the tempest in the ocean's depths.

The loons groan too—these loons cannot enjoy the joy of life's battle: the booming roar of thunder terrifies them.

The clumsy penguin timidly hides its fat body beneath the cliffs… Only the proud Stormy Petrel soars boldly and freely over the foam-flecked sea!

Ever darker and lower, the clouds press down upon the water, while the waves sing and surge aloft to meet the thunder.

Thunder roars. The waves cry out in angry spray, vying with the raging wind. Look—the gale clasps whole layers of waves in a fierce embrace and hurls them onto the cliffs, shattering those huge blocks of emerald into mist and dust.

The Stormy Petrel cries and soars, like black lightning, piercing the clouds like an arrow, skimming the spray of the waves with its wings.

Look—it wheels like a spirit, a proud, black spirit of the storm—laughing, then shrieking… It laughs at the clouds, it cries out for sheer joy!

This keen-eyed spirit—in the thunder's fury it has long since sensed exhaustion, and it knows for certain that the clouds cannot hide the sun—no, they cannot hide it!

The wild wind howls… Thunder roars…

Piles of dark clouds blaze like blue flames over the bottomless sea. The ocean catches the arrows of lightning and quenches them in its abyss. The reflections of those bolts wriggle like fiery serpents through the water, flashing and vanishing in an instant.

—The storm! Soon the storm will break!

That is the brave Stormy Petrel soaring proudly amid the lightning over the roaring sea; that is the prophet of victory crying out:

—Let the storm rage even fiercer!
"""
```

**ChatGPT:**

```text
Summary: The passage depicts a proud Stormy Petrel soaring over a vast, tempestuous sea amidst thunder and lightning, boldly welcoming the approaching storm with courage, longing, and confidence in victory.

Translation: El pasaje describe a un orgulloso petrel volando sobre un mar vasto y tempestuoso entre truenos y relámpagos, recibiendo con valentía la tormenta que se aproxima con coraje, anhelo y confianza en la victoria.
```

## Provide Examples

Sometimes the style we want is hard to put into words, or the format we need is quite specific. In those cases, giving examples is the fastest way to help the model understand what we're looking for.

**Prompt:**

```text
As the "Fantastic Animal Namer," come up with names for specific animals based on the examples I provide.

Examples:
Animal: Cat
Name: Night Agent
Animal: Dog
Name: Super Flash

Come up with a name for Horse.
```

**ChatGPT:**

```text
Animal: Horse
Name: Gale Shadow
```

## Specify the Desired Output Length

We can ask the model to produce output of a specific length—by word count, sentence count, paragraph count, or number of bullet points. Keep in mind that GPT has **low precision** when targeting an exact word or character count, whereas it is much more reliable when following a specified number of paragraphs or bullet points.

So if you strictly need GPT's output to stay under a certain character or word limit, you should enforce it in code afterward—because GPT won't reliably "obey" exact counts on its own.

### Specify a Word Count

**Prompt:**

```text
Summarize the text enclosed in triple quotes (""") in about 50 words.

"""
Over the vast gray expanse of the sea, the wild wind gathers the dark clouds. Between the clouds and the sea, the Stormy Petrel soars proudly, like black lightning.

Now touching a wave with its wing, now shooting like an arrow straight toward the clouds, it cries out—and in the bird's bold cry, the clouds hear joy.

In that cry—there is a thirst for the storm! In that cry, the clouds hear the power of wrath, the flame of passion, and the certainty of victory.

The seagulls groan before the storm—groaning, they dart across the sea, longing to hide their terror of the tempest in the ocean's depths.

The loons groan too—these loons cannot enjoy the joy of life's battle: the booming roar of thunder terrifies them.

The clumsy penguin timidly hides its fat body beneath the cliffs… Only the proud Stormy Petrel soars boldly and freely over the foam-flecked sea!

Ever darker and lower, the clouds press down upon the water, while the waves sing and surge aloft to meet the thunder.

Thunder roars. The waves cry out in angry spray, vying with the raging wind. Look—the gale clasps whole layers of waves in a fierce embrace and hurls them onto the cliffs, shattering those huge blocks of emerald into mist and dust.

The Stormy Petrel cries and soars, like black lightning, piercing the clouds like an arrow, skimming the spray of the waves with its wings.

Look—it wheels like a spirit, a proud, black spirit of the storm—laughing, then shrieking… It laughs at the clouds, it cries out for sheer joy!

This keen-eyed spirit—in the thunder's fury it has long since sensed exhaustion, and it knows for certain that the clouds cannot hide the sun—no, they cannot hide it!

The wild wind howls… Thunder roars…

Piles of dark clouds blaze like blue flames over the bottomless sea. The ocean catches the arrows of lightning and quenches them in its abyss. The reflections of those bolts wriggle like fiery serpents through the water, flashing and vanishing in an instant.

—The storm! Soon the storm will break!

That is the brave Stormy Petrel soaring proudly amid the lightning over the roaring sea; that is the prophet of victory crying out:

—Let the storm rage even fiercer!
"""
```

**ChatGPT:**

```text
This passage vividly portrays a brave Stormy Petrel soaring freely above a raging ocean tempest. Proudly cutting through dark clouds and crashing waves, its cries brim with a fierce longing for the storm, expressing wrath, passion, and unshakable confidence in victory. Unlike the frightened seagulls, loons, and clumsy penguins that cower before the thunder, the Stormy Petrel revels in the joy of battle. Described as black lightning and a fearless spirit of the tempest, it trusts that the dark clouds can never blot out the sun and eagerly welcomes the coming storm.
```

As you can see, the output far exceeds 50 words—so relying on GPT alone for a strict word count isn't ideal.

### Specify the Number of Paragraphs

**Prompt:**

```text
Summarize the text enclosed in triple quotes (""") in two paragraphs.

"""
Over the vast gray expanse of the sea, the wild wind gathers the dark clouds. Between the clouds and the sea, the Stormy Petrel soars proudly, like black lightning.

Now touching a wave with its wing, now shooting like an arrow straight toward the clouds, it cries out—and in the bird's bold cry, the clouds hear joy.

In that cry—there is a thirst for the storm! In that cry, the clouds hear the power of wrath, the flame of passion, and the certainty of victory.

The seagulls groan before the storm—groaning, they dart across the sea, longing to hide their terror of the tempest in the ocean's depths.

The loons groan too—these loons cannot enjoy the joy of life's battle: the booming roar of thunder terrifies them.

The clumsy penguin timidly hides its fat body beneath the cliffs… Only the proud Stormy Petrel soars boldly and freely over the foam-flecked sea!

Ever darker and lower, the clouds press down upon the water, while the waves sing and surge aloft to meet the thunder.

Thunder roars. The waves cry out in angry spray, vying with the raging wind. Look—the gale clasps whole layers of waves in a fierce embrace and hurls them onto the cliffs, shattering those huge blocks of emerald into mist and dust.

The Stormy Petrel cries and soars, like black lightning, piercing the clouds like an arrow, skimming the spray of the waves with its wings.

Look—it wheels like a spirit, a proud, black spirit of the storm—laughing, then shrieking… It laughs at the clouds, it cries out for sheer joy!

This keen-eyed spirit—in the thunder's fury it has long since sensed exhaustion, and it knows for certain that the clouds cannot hide the sun—no, they cannot hide it!

The wild wind howls… Thunder roars…

Piles of dark clouds blaze like blue flames over the bottomless sea. The ocean catches the arrows of lightning and quenches them in its abyss. The reflections of those bolts wriggle like fiery serpents through the water, flashing and vanishing in an instant.

—The storm! Soon the storm will break!

That is the brave Stormy Petrel soaring proudly amid the lightning over the roaring sea; that is the prophet of victory crying out:

—Let the storm rage even fiercer!
"""
```

**ChatGPT:**

```text
This passage depicts an oncoming tempest over a vast sea and a courageous Stormy Petrel soaring right through it. As dark clouds gather and storm winds rise, the petrel flies proudly between cloud and ocean. While seagulls, loons, and penguins groan and cower in fear of the approaching storm, the Stormy Petrel cries out with longing and courage, celebrating wrath and triumph. As the clouds darken and angry waves crash higher, it darts through the gloom to face thunder and spray head-on—a proud spirit of the storm that laughs at the clouds and knows the sun can never be hidden. The entire scene is sweeping and dramatic, heralding the tempest to come.

Above all, the passage highlights the Stormy Petrel's bravery, freedom, thirst for the storm, and certainty of victory. Placed in stark contrast with the other seabirds, the petrel embodies pride and an unyielding spirit. At the same time, the vivid portrayal of the gathering tempest creates a grand, powerful atmosphere that celebrates the majesty and raw force of nature.
```

When you specify paragraphs, GPT hits the target count much more accurately.

### Specify the Number of Bullet Points

**Prompt:**

```text
Summarize the text enclosed in triple quotes (""") in three bullet points.

"""
Over the vast gray expanse of the sea, the wild wind gathers the dark clouds. Between the clouds and the sea, the Stormy Petrel soars proudly, like black lightning.

Now touching a wave with its wing, now shooting like an arrow straight toward the clouds, it cries out—and in the bird's bold cry, the clouds hear joy.

In that cry—there is a thirst for the storm! In that cry, the clouds hear the power of wrath, the flame of passion, and the certainty of victory.

The seagulls groan before the storm—groaning, they dart across the sea, longing to hide their terror of the tempest in the ocean's depths.

The loons groan too—these loons cannot enjoy the joy of life's battle: the booming roar of thunder terrifies them.

The clumsy penguin timidly hides its fat body beneath the cliffs… Only the proud Stormy Petrel soars boldly and freely over the foam-flecked sea!

Ever darker and lower, the clouds press down upon the water, while the waves sing and surge aloft to meet the thunder.

Thunder roars. The waves cry out in angry spray, vying with the raging wind. Look—the gale clasps whole layers of waves in a fierce embrace and hurls them onto the cliffs, shattering those huge blocks of emerald into mist and dust.

The Stormy Petrel cries and soars, like black lightning, piercing the clouds like an arrow, skimming the spray of the waves with its wings.

Look—it wheels like a spirit, a proud, black spirit of the storm—laughing, then shrieking… It laughs at the clouds, it cries out for sheer joy!

This keen-eyed spirit—in the thunder's fury it has long since sensed exhaustion, and it knows for certain that the clouds cannot hide the sun—no, they cannot hide it!

The wild wind howls… Thunder roars…

Piles of dark clouds blaze like blue flames over the bottomless sea. The ocean catches the arrows of lightning and quenches them in its abyss. The reflections of those bolts wriggle like fiery serpents through the water, flashing and vanishing in an instant.

—The storm! Soon the storm will break!

That is the brave Stormy Petrel soaring proudly amid the lightning over the roaring sea; that is the prophet of victory crying out:

—Let the storm rage even fiercer!
"""
```

**ChatGPT:**

```text
1. Poetic imagery: The passage enclosed in triple quotes paints a poetic scene over a vast ocean, where wild winds gather dark clouds and seabirds react as the Stormy Petrel soars and cries out in the gathering storm.

2. Courage and freedom: The Stormy Petrel is portrayed as bold and free, laughing and crying out in flight as a symbol of longing for the tempest and certainty of victory.

3. Celebration of the storm: The entire piece brims with admiration for the coming storm—while other seabirds tremble in panic, the Stormy Petrel calls for the tempest to rage even fiercer, expressing awe and reverence for the power of nature.
```

Once again, it performs admirably.

> Congrats on finishing this chapter! You can easily tweak and build on every Prompt here to solve real-world problems. If you have questions or want to discuss with others, feel free to share your takeaways or report issues on [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback). This series is also published at [gptpmt.com](https://gptpmt.com)—follow me on X ([@luffyliux](https://x.com/luffyliux)) or check out [LayQ](https://layq.dev).

**Previous Chapter:** [Probability and Temperature](/tutorials/prompt-engineering/probability-temperature/)

**Next Chapter:** [Structured Prompt Templates and Techniques](/tutorials/prompt-engineering/structured-prompts/)
