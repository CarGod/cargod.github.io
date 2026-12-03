---
locale: "en"
title: "Getting GPT to Output JSON Data"
seoTitle: "Getting JSON Output from GPT: Structured Data | Luffy Liu"
description: "Through a progressive case study of an elementary school teacher organizing student self-introductions, learn why structured JSON data matters and how to update your Prompt so GPT reliably outputs valid JSON."
slug: "json-output"
contentKey: "tutorial.prompt-engineering.json-output"
translation_of: "/tutorials/prompt-engineering/json-output/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 7
media_base: "shared:prompt-engineering.json-output"
tags:
  - id: "prompt-engineering"
    label: "Prompt Engineering"
  - id: "structured-output"
    label: "Structured Output"
draft: false
---

## What Is JSON?

JSON (JavaScript Object Notation) is a lightweight data-interchange format that is easy for humans to read and write, and equally easy for machines to parse and generate. Its main job is passing data between different systems—such as between a web page and a server, or between different applications.

JSON organizes data as key-value pairs, where each key is a string and each value can be a string, number, boolean, array, object, and more. That clean structure makes JSON straightforward to learn and use.

Here is a simple example of JSON data:

```json
{
  "name": "John",
  "age": 30,
  "isStudent": false,
  "grades": [90, 85, 88],
  "address": {
    "city": "New York",
    "zipcode": "10001"
  }
}
```

This JSON object describes a person, including their name (`name`), age (`age`), student status (`isStudent`), grades (`grades`), and address (`address`). Here, `name` is a string, `age` is a number, `isStudent` is a boolean, `grades` is an array, and `address` is an object with two properties: city and ZIP code.

Using JSON comes with several major advantages:

1. **Easy to read and write:** JSON uses a clean, concise text format that humans can read and write effortlessly, reducing mistakes.
2. **Cross-platform compatibility:** JSON is language-independent—virtually every modern programming language supports parsing and generating JSON, making data exchange across platforms and systems seamless.
3. **Flexible data structures:** JSON handles complex structures—including nested objects and arrays—to represent all kinds of data cleanly.
4. **Efficient over the network:** JSON payloads are compact and fast to transmit, making them ideal for network communication.

In short, JSON is a simple, lightweight, versatile data-interchange format widely used in web development, mobile apps, and API communication—an indispensable tool in modern software engineering.

## Why Use JSON?

From the overview above, it's easy to see that JSON is a clean, universal structured data format supported by every programming language. Still, why should we use JSON—or why *must* we use JSON in certain cases?

### A Teacher's Dilemma

Let's walk through an example. Suppose I'm an elementary school teacher. On the first day of school, I ask the kids in my class to write a short self-introduction, and afterward I want to enter their details into the school's student management system. Every child writes different details in their own phrasing, which makes extracting the fields with traditional tools tough. That's a perfect job for GPT.

**Example 1:**

```text
My name is Zhang San, I'm 9 years old, and I live in Xingfu Residential Community. My mom is a teacher and my dad is a doctor. I like drawing and singing.
```

**Example 2:**

```text
I'm Xiaomei, 8 years old, and I live in Wutong Garden. My favorite thing is dancing. Dad is really busy catching bad guys every day, and Mom stays home taking care of me.
```

Using what we learned in the previous chapter, we quickly put together a Prompt:

**Prompt:**

```text
# Role
Student Information Extractor

## Skills
- Fluent in English
- Strong reading comprehension

## Action
Based on the student's description, extract their name, age, parents' occupations, home address, and hobbies

## Constraints
- Ignore irrelevant details
- Rephrase details from the student's self-introduction more clearly where appropriate
- Convert descriptions of parents' work into proper job titles

## Format
Name:
Age:
Father's occupation:
Mother's occupation:
Home address:
Hobbies:
```

Feed in the two examples above, and we get exactly what we asked for:

**ChatGPT - Example 1:**

```text
Name: Zhang San
Age: 9
Father's occupation: Doctor
Mother's occupation: Teacher
Home address: Xingfu Residential Community
Hobbies: Drawing, Singing
```

**ChatGPT - Example 2:**

```text
Name: Xiaomei
Age: 8
Father's occupation: Police officer
Mother's occupation: Homemaker
Home address: Wutong Garden
Hobbies: Dancing
```

At first glance that looks great—until you think about the next step: how do we actually enter all of this into the student management system? For two students, sure, you could type it in by hand. What about 100 students? That teacher would be exhausted.

So we write a small program to batch-import the data into the student management system. With the plain-text format above, though, reliably mapping each field turns out to be painful.

To a computer, what we're feeding in is just multi-line plain text. If I want to grab the student's name, my code has to do something like:

Take line 1 of the text, start right after `"Name: "`, and slice to the end of the line.

Same thing for every other field. Even setting aside how clunky and error-prone that is, watch what happens if we decide to add a new field for the student's gender:

```text
Name: Xiaomei
Gender: Female
Age: 8
Father's occupation: Police officer
Mother's occupation: Homemaker
Home address: Wutong Garden
Hobbies: Dancing
```

Suddenly line 2—where our code expected the student's age—holds the gender instead, and the program crashes.

Now some of you might think: "Easy—just look for the label `Age:` instead of relying on line numbers!"

Okay, what if we then add the parents' ages too?

```text
Name: Xiaomei
Gender: Female
Age: 8
Father's occupation: Police officer
Age: 36
Mother's occupation: Homemaker
Age: 34
Home address: Wutong Garden
Hobbies: Dancing
```

That breaks immediately! The root problem is that plain text has no real structure. It might limp along for trivial data, but as soon as the data gets even slightly complex, it falls apart—and you need JSON.

The beauty of JSON is that every programming language supports it natively with built-in tools to read and manipulate it, and no matter how nested or complex the relationships get, JSON represents them cleanly.

For the example above, JSON expresses everything unambiguously:

```json
{
  "name": "Xiaomei",
  "gender": "Female",
  "age": 8,
  "father": {
    "job": "Police officer",
    "age": 36
  },
  "mother": {
    "job": "Homemaker",
    "age": 34
  },
  "address": "Wutong Garden",
  "hobby": ["Dancing"]
}
```

That's why in real-world workflows and more complex applications, we often want GPT to return JSON directly.

It is also the foundation for using AI to tackle much bigger, more sophisticated problems.

## How to Get GPT to Output JSON Data

It's actually very simple—we only need to make a few small tweaks to our Prompt:

### Before

**Prompt:**

```text
# Role
Student Information Extractor

## Skills
- Fluent in English
- Strong reading comprehension

## Action
Based on the student's description, extract their name, age, parents' occupations, home address, and hobbies

## Constraints
- Ignore irrelevant details
- Rephrase details from the student's self-introduction more clearly where appropriate
- Convert descriptions of parents' work into proper job titles

## Format
Name:
Age:
Father's occupation:
Mother's occupation:
Home address:
Hobbies:
```

### After

**Prompt:**

```text
# Role
Student Information Extractor

## Skills
- Fluent in English
- Strong reading comprehension
- Proficient in JSON data format

## Action
- Based on the student's description, extract their name, age, parents' occupations, home address, and hobbies, and output the result in JSON format

## Constraints
- Ignore irrelevant details
- Rephrase details from the student's self-introduction more clearly where appropriate
- Convert descriptions of parents' work into proper job titles
- Ensure your output contains only a single valid JSON object

## Format
- Use the following JSON keys: name, age, father_job, mother_job, address, hobby
```

### Demo

**Example:**

```text
My name is Zhang San, I'm 9 years old, and I live in Xingfu Residential Community. My mom is a teacher and my dad is a doctor. I like drawing and singing.
```

**ChatGPT:**

```json
{
  "name": "Zhang San",
  "age": 9,
  "father_job": "Doctor",
  "mother_job": "Teacher",
  "address": "Xingfu Residential Community",
  "hobby": ["Drawing", "Singing"]
}
```

![Example of GPT outputting JSON data](assets/json_format-1.png)

> Congrats on finishing this chapter! You now know how to get GPT to output JSON data, giving you the foundation to solve much more complex problems. If you have questions or want to discuss with others, feel free to share your takeaways or report issues on [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback). This series is also published at [gptpmt.com](https://gptpmt.com)—follow me on X ([@luffyliux](https://x.com/luffyliux)) or check out [LayQ](https://layq.dev).

**Previous Chapter:** [Structured Prompt Templates and Techniques](/tutorials/prompt-engineering/structured-prompts/)

**Next Chapter:** [Making Good Use of XML Tags](/tutorials/prompt-engineering/xml-delimiters/)
