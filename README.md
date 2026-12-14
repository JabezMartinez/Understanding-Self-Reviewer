# Understanding the Self – Reviewer Quiz Game

A retro, terminal-style quiz game for reviewing **Understanding the Self** (GE course). Pick a chapter, a section, or a mixed set, answer multiple-choice questions, and learn a "Did you know?" fact after each answer.

Built with plain HTML, CSS, and JavaScript. No frameworks, no build step, no dependencies.

# Understanding the Self: Reviewer Quiz Game

A quiz game for reviewing Understanding the Self: 7 chapters and 339 questions.

## How to run

1. Put all the game files in one folder.
2. Open `index.html` in a web browser.

No installation is needed.

## What you can do

- **Chapter quizzes:** by section, or 5, 10 or all questions from a chapter.
- **All chapters:** 30 mixed questions.
- **Practice:** identification, true or false, or mixed. Practice does not change best scores.
- **Identify the kind:** 10 questions drawn from 15 short situations.
- **Summaries:** short notes for each section.
- **Trivia Corner:** facts for each chapter. Those marked "Beyond the reviewer" may not be on the exam.
- **Best scores:** saved in your browser on your device.

## Controls

- `1` to `4`: choose an answer.
- `Enter`: check a typed answer, or go to the next question.

In identification, if your answer means the same as the correct one, use the button to count it.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The page to open |
| `style.css` | Colors and layout |
| `script.js` | How the game works |
| `data.js` | Chapters, questions and the original trivia |
| `extras.js` | Summaries, situation questions and extra trivia |

## Adding questions

In `data.js`, add to a chapter's `q` list. The correct answer goes first, and choices are shuffled in the game. `s` is the section number, starting at 0.

```js
{"t": "Your question...", "o": ["Correct", "Wrong 1", "Wrong 2", "Wrong 3"], "s": 0}
```

In `extras.js`, add a situation to `D.kinds`. The first number is the chapter, starting at 0.

```js
[0, "Your situation...", "Correct", "Wrong 1", "Wrong 2", "Wrong 3"]
```

## To check

The question about liberation from Japanese colonization gives 1946. Historically, liberation was in 1944–45, and July 4, 1946 was independence from the United States. Confirm with your teacher which answer the exam expects.

## Disclaimer

This is an unofficial study aid made for review purposes. Always check your course materials and instructor for the authoritative content.

## License

MIT License Copyright (c) 2026 Jabez Martinez
