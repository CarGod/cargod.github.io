---
title: "In the Age of AI, Do We Still Need to Learn?"
seoTitle: "In the Age of AI, Do We Still Need to Learn? | Luffy Liu"
slug: "ai-era-reading-thinking-delta"
contentKey: "blog.ai-era-reading-thinking-delta"
translation_of: "/blog/ai-era-reading-thinking-delta/"
locale: "en"
description: "AI retrieves public knowledge in a second, yet your output ceiling still depends on mental models, sharp questions, value judgment, and practical AI literacy—the human delta."
published: "2026-12-04"
updated: "2026-12-04"
tags:
  - id: "ai"
    label: "AI"
  - id: "creativity"
    label: "Creativity"
  - id: "ai-literacy"
    label: "AI Literacy"
  - id: "critical-thinking"
    label: "Critical Thinking"
  - id: "reading"
    label: "Reading"
cover: "assets/cover-ai-era-reading-thinking-delta-v1.jpg"
cover_alt: "A green banker's lamp illuminates a crystal prism, deckle-edge blank paper, brass compass, and fountain pen on a dark walnut desk, casting an amber ray"
media_base: "shared:ai-era-reading-thinking-delta"
draft: false
---

Recently I watched three short interviews about AI back to back, and one question stayed with me long after I put my phone down.

The first clip featured Professor Wu Fei, Dean of the Undergraduate College and Qiushi Distinguished Professor at Zhejiang University, speaking in a CCTV Science & Technology Innovation Gala interview. His point was blunt: if you do not read, you can only ask AI trivial questions. Zhejiang University has a motto: “turn people who know how to read into people who know how to create.” Reading fills your head with working mental models so you can ask sharper questions, judge what AI synthesizes, and iterate through human–AI collaboration to produce a uniquely human **Δ (delta)** on top of existing public corpora.

The second clip pushed back against a sentiment that has grown surprisingly common: that learning knowledge no longer matters. Since AI can retrieve and summarize public information in a second, reading deeply starts to feel slow and unnecessary. The warning in that clip was quiet but sharp: once you hand over learning, questioning, and judgment together, the effort you save today eventually costs you your own independent judgment.

The third clip was a CCTV.com interview with Kai-Fu Lee on AI literacy for younger people. His advice came down to three practical habits: treat AI as a new way of thinking at the center of your work rather than a peripheral app; pragmatically adopt tools that genuinely help in your own domain; and stop freezing over whether AI will replace your job. Missing this shift today, he argued, is like wanting to be a journalist 30 years ago without knowing Word, or wanting to be a photographer 15 years ago without knowing Photoshop.

Each clip started from a different angle, yet all three pointed to the same reality.

Over the past few years I have used AI every day for engineering, exploration, and real operations. The deeper I go, the clearer one pattern becomes: as models grow stronger, everyone gets roughly the same compute and public knowledge. What separates the results keeps moving back to the person—what you have read, what yardsticks you carry in your head, and whether you can ask real questions. That decides whether AI acts as a parrot or a multiplier.

## Why “Without Reading, You Only Ask AI Trivial Questions”

When people first start using large language models, many expect a kind of mind reading: if the model is smart enough, it should guess what I want and hand me the best answer automatically.

In practice, the opposite happens.

Large language models generate probable continuations across vast public human corpora. Toss in a vague one-liner and the model plays it safe by aiming near the statistical center. The result reads smoothly and looks reasonable, yet inside a concrete project it feels flat and generic.

AI cannot decide what “good” means for your problem. It can only reason along the coordinate system you supply. Without coordinates of your own, you ask surface questions and get surface answers.

Take a very common everyday example: plenty of people now ask AI to design a product landing page, an event poster, or a presentation graphic.

The shortcut is to type “make a sleek tech poster,” maybe adding a couple of vague adjectives like “modern,” “premium,” or “clean.” The model is fast and returns polished drafts in seconds. Put them in front of a real audience, though, and they look like the same stock template everyone has seen before: scattered focal points, muddy color contrast, crowded elements, nothing obviously broken yet completely forgettable.

Swapping in fancier adjectives rarely moves the needle. The real bottleneck has very little to do with prompt tricks—it is simply not being able to articulate what makes a page actually hold together visually.

By contrast, someone who has worked through a few time-tested design classics—such as Josef Albers’s *Interaction of Color*, Kenya Hara’s *Designing Design*, and Josef Müller-Brockmann’s *Grid Systems in Graphic Design*—looks at those same generic drafts and immediately sees concrete flaws:

- Value hierarchy is flat, so even bright hues blur together on screen;
- Negative space is an active container that supports information, yet it was treated as leftover margin;
- Without a clear grid structure, headings, visuals, and body copy pull in different directions;
- Too many competing elements crowd out the discipline of subtraction.

Translate those principles into checkable layout and color constraints, then run controlled iterations with the model. Only then do the outputs break away from the generic average and start carrying a genuine human **Δ**.

The model has not changed. What changed is the framework in the user’s head for asking questions and spotting what is missing.

### The Three-Step Human–AI Loop: Ask, Judge, Follow Up

In his interview, Professor Wu broke human–AI collaboration into a clean loop that explains exactly where that gap comes from.

![The human-AI delta loop: mental model, sharp questions, value judgment and verification, and multi-round iteration](assets/diagram-01-delta-loop-en-v1.png)

First, build substance in your own mind and ask a well-framed question. Good questions push the model into deeper, more specific reasoning instead of leaving it on generic autopilot.

Second, apply value judgment to what AI synthesizes. This step cannot be skipped or outsourced. Whether an output is accurate, fits the real context, and stays within factual and ethical boundaries is a human call.

Third, use what you spotted to narrow constraints, ask sharper follow-ups, and iterate again.

Useful work rarely shows up on prompt one. It usually appears in round three or round five, right at the moment you sense something is slightly off and can name exactly why. Public human knowledge already sits inside the model; our job is to stand on that stock and grind out the human **Δ** above it.

## What Do We Actually Lose When We Outsource Thinking to AI?

That brings us to the second clip and the idea that “knowledge is useless now.”

It is easy to see why the argument spreads. AI can condense a 300-page book into ten bullet points in three seconds and draft a research memo in half a minute. When anything can be looked up on demand, why struggle through dense books and slow thinking?

Over the past couple of years, empirical studies have started testing what happens in real workflows, and three findings are worth reading side by side.

First, a CHI 2025 study by researchers at Microsoft Research and Carnegie Mellon University surveyed 319 knowledge workers across 936 real-world examples of generative AI use. A clear split emerged: higher confidence in AI correlated with less critical thinking, while higher confidence in one’s own judgment correlated with more active scrutiny.

More importantly, AI did not erase critical thinking—it shifted where the cognitive work lives, moving from information gathering and basic execution toward **information verification, response integration, and task stewardship**. Out of 319 participants, 58 explicitly reported barriers to inspecting AI answers when they lacked enough domain knowledge to tell whether the model was right.

Second, a field experiment by Harvard Business School and Boston Consulting Group, published in *Organization Science* in 2026, randomly assigned 758 consultants to realistic knowledge-intensive tasks and coined an apt term: the **Jagged Technological Frontier**.

For tasks inside AI’s capability frontier, consultants using AI completed roughly 12% more tasks and achieved more than 40% higher quality. Yet on a complex judgment task outside that frontier, consultants using AI were 19 percentage points less likely to produce a correct solution than colleagues working without AI.

The reason is simple. Outside its frontier, AI does not stutter or flash a warning light. It produces equally polished, confident prose. Without a domain framework of your own to map that uneven edge, fluency itself becomes the trap.

Third, an MIT Media Lab EEG study reported in 2025 tracked 54 participants writing essays over four months and introduced the phrase **Cognitive Debt**. Participants who relied entirely on an LLM showed lower neural connectivity during writing, weaker recall, and less ownership over their text.

To stay honest about boundaries: the sample was small (54 people), and follow-up reviews have pointed out that lower EEG engagement during a single session partly reflects ordinary cognitive offloading—much like using a calculator instead of doing long multiplication in your head. It does not prove that using AI makes people permanently dumber.

Even with that caveat, the warning behind “cognitive debt” is practical. Saving effort on a routine task is fine. Continuously outsourcing framing, checking, and judgment is another story: it feels effortless today, until a high-stakes decision lands outside the frontier and you have no mental scaffold to stand on.

### Reading with Real Work Problems to Counter System 1

I catch myself fighting that same shortcut impulse at work all the time.

When a team debates a system architecture upgrade or evaluates a new product direction, it is tempting to drop the context into AI, generate a tidy pros-and-cons table in two minutes, nod along, and call it a decision.

Yet the questions that actually determine whether the move succeeds almost always hide outside that table: is this change merely a local improvement along the old path, or a genuine innovation worth the transition pain? If we switch, where do the real switching costs sit for downstream users and internal teams, and which hidden frictions did the summary miss?

When you hit questions like that, a three-line AI book summary will not save you. I still go back to *Yu Jun’s Product Methodology* with those concrete dilemmas in hand—reworking user value, switching costs, and transaction framing—alongside Daniel Kahneman’s dual-system model in *Thinking, Fast and Slow*.

Kahneman noted that the brain prefers saving energy by letting fast, intuitive **System 1** run on autopilot, engaging slow, deliberate **System 2** only when friction forces it to.

AI answers fast, smoothly, and persuasively. By design, it feeds System 1 effortlessly.

![Comparing outsourcing thinking versus driving AI: passive acceptance builds cognitive debt, while structured framing and verification create the human delta](assets/diagram-02-outsourcing-vs-driving-en-v1.png)

If your only goal is to look up a definition, AI beats flipping pages every time. Reading earns its keep when you bring a real dilemma to a classic work, force yourself to slow down into System 2, and walk through the reasoning yourself.

Once you have walked that path, the framework belongs to you. The next time you open a chat window, you stop reading merely for “does this sound plausible?” and start spotting which premise quietly shifted or which assumption breaks under pressure.

## What Does Practical AI Literacy Look Like Day to Day?

If reading and thinking remain the anchor, how should ordinary professionals or younger builders turn the third clip’s “AI literacy” into daily practice?

Kai-Fu Lee’s three points map cleanly onto three practical layers: mindset, tools, and problem framing.

![Three-layer model of practical AI literacy: calm foundation, pragmatic tools, and mindset core](assets/diagram-03-ai-literacy-layers-en-v1.png)

### Layer One: Drop the Fear and Use It on Daily Tasks

Spend less energy debating whether AI will replace your job, and more energy bringing a dependable AI tool into the real work already on your desk.

Thirty years ago, Word did not eliminate journalists, yet it reset the baseline for drafting and editing, leaving people who refused computers behind. Fifteen years ago, Photoshop did not eliminate photographers, yet practitioners who stayed strictly inside the darkroom lost ground.

The same holds now. Fearing a tool will not pause its progress, and anxiety never builds a skill. The only reliable cure for abstract fear is hands-on friction: pick one task you do every day, run it with AI, see where it saves half a day, and watch exactly where it starts making things up.

Once your hands are on the wheel, vague dread turns into concrete intuition.

### Layer Two: Adopt Useful Domain Tools—Never Copy Blindly

AI literacy does not mean chasing every shiny launch or copying whichever GitHub repository jumped ten thousand stars this week. Practical adoption means testing tools against your actual requirements and keeping the habit of measuring their boundaries yourself.

Not long ago, several wildly popular open-source visual and design projects made the rounds online. Their demo videos looked slick, and plenty of people wanted to drop them straight into production. When I ran controlled tests on real layouts, however, the engineering cracks showed up immediately:

- Heavy reliance on hardcoded absolute coordinates meant a minor copy or ratio tweak broke the whole canvas;
- Mixed CJK and English line wrapping easily triggered overlaps or clipped labels;
- Built-in automated checks watched only surface rules and missed visual defects obvious to the naked eye.

Once those limits were clear, I neither copied the repositories blindly nor threw them away out of hand. I extracted the useful methodological ideas, combined them with my own constraints, and built a calmer, more maintainable setup.

In a boom of AI tools and open-source frameworks, blind rejection and blind copying are two sides of the same coin. Being pragmatic means testing early and keeping the judgment to choose what stays and what you rebuild.

### Layer Three: Put AI at the Center of How You Break Down Problems

At this layer, AI stops being a side utility you open at the end to polish a paragraph and becomes part of how you design the work from minute one.

When a new task arrives, three concrete questions help set the split:

- Which parts—information synthesis, wide option exploration, first drafts, or repetitive execution—should go to AI immediately for throughput?
- Which parts—goal definition, hidden constraints, taste, and trade-offs—require human yardsticks first?
- Once AI produces a draft, what checkable criteria will I use to audit, compare, and own the final result?

Answer those three clearly, and the relationship stops being “who replaces whom.” It becomes clear human–AI division of labor: AI maximizes public recall and execution speed, while you hold direction, standards, and the final **Δ**.

## Closing Thoughts

Looking back at those three clips, they all circle the same plain truth.

The faster AI delivers answers, the less we can afford to treat reading and thinking as outdated chores. Reading was never just about memorizing facts you can now look up in a second. It builds sturdy coordinates in your head so that when a flood of fluent outputs hits your screen, you know what to ask, what to trust, and what to push back on.

When I wrote *[Escaping AI Anxiety: Discover, Think, Create](/blog/escaping-ai-anxiety/)*, I noted that AI gives nearly everyone the same baseline capability—the real gap comes from the person. After working through day-to-day projects, product trade-offs, and open-source tool evaluations, that idea feels even more concrete.

The gap is not just whether you use AI. It is whether you have read serious books with real problems in mind, paused on a polished answer to ask “does this premise actually hold?”, and rebuilt a cleaner solution once you found where a popular tool breaks.

Answers keep getting cheaper. Good questions and honest judgment keep getting rarer.

Read a few books built to last, spar with AI on real problems, and keep the human **Δ** in your own hands.

## References

- Professor Wu Fei (Dean of the Undergraduate College and Qiushi Distinguished Professor, Zhejiang University), public interview on *China Science & Technology Innovation Gala* (CCTV) and lecture coverage on turning readers into creators and AI-era questioning ([Shenzhen University AI STEP Lecture Report](https://gra.szu.edu.cn/info/1049/4876.htm)).
- Kai-Fu Lee, CCTV.com interview on the three pillars of AI literacy for younger generations.
- Hao-Ping Lee, Advait Sarkar, Lev Tankelevitch, Ian Drosos, Sean Rintel, Richard Banks, and Nicholas Wilson (2025), [The Impact of Generative AI on Critical Thinking: Self-Reported Reductions in Cognitive Effort and Confidence Effects From a Survey of Knowledge Workers](https://www.microsoft.com/en-us/research/uploads/prod/2025/01/lee_2025_ai_critical_thinking_survey.pdf), Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems (CHI '25).
- Fabrizio Dell'Acqua, Edward McFowland III, Ethan Mollick, Hila Lifshitz, Katherine C. Kellogg, Saran Rajendran, Lisa Krayer, François Candelon, and Karim R. Lakhani (2026), [Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of Artificial Intelligence on Knowledge Worker Productivity and Quality](https://doi.org/10.1287/orsc.2025.21838), *Organization Science*, 37(2), 403–423.
- Nataliya Kosmyna et al., MIT Media Lab (2025), *Your Brain on ChatGPT: Accumulation of Cognitive Debt when Using an AI Assistant for Essay Writing Task*.
- Books mentioned: Josef Albers, *Interaction of Color*; Kenya Hara, *Designing Design*; Josef Müller-Brockmann, *Grid Systems in Graphic Design*; Yu Jun, *Yu Jun’s Product Methodology*; Daniel Kahneman, *Thinking, Fast and Slow*.

## Follow the WeChat Official Account

If you are also following practical AI workflows, personal growth, and real-world product lessons, feel free to follow the WeChat official account “刘路飞”. I will keep writing down the detours I hit and the lessons that hold up.
