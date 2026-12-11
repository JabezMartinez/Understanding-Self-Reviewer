# Understanding-Self-Reviewer

# Understanding the Self – Reviewer Quiz Game

A retro, terminal-style quiz game for reviewing **Understanding the Self** (GE course). Pick a chapter, a section, or a mixed set, answer multiple-choice questions, and learn a "Did you know?" fact after each answer.

Built with plain HTML, CSS, and JavaScript. No frameworks, no build step, no dependencies.

## Features

- **339 questions** across 7 chapters, each split into sections
- **Flexible quiz modes**
  - By section
  - Whole chapter (5, 10, or all questions)
  - All chapters mix (30 random questions)
- **Shuffled questions and answer choices** every run
- **Instant feedback** with the correct answer shown
- **"Did you know?"** trivia after every question
- **Trivia Corner** for reading facts from every chapter
- **Best scores** saved per chapter in your browser (`localStorage`)
- **Keyboard shortcuts**: `1`–`4` to answer, `Enter` or `Space` for next
- **Light and dark mode** that follows your system setting
- **Mobile friendly**, including safe-area support for notched phones

## Chapters Covered

| # | Chapter | Questions |
|---|---------|-----------|
| 1 | Supernaturals: Believe It or Not! (Spiritual Self) | 87 |
| 2 | Finding and Creating the Meaning of Life (Frankl) | 35 |
| 3 | Political Self (Who Is a Filipino?) | 50 |
| 4 | Digital Self | 32 |
| 5 | How to Become a Better Learner (Metacognition) | 30 |
| 6 | Do Not Just Dream, Make It Happen (Bandura, Dweck, Locke) | 42 |
| 7 | Less Stress, More Care | 63 |

## Getting Started

No installation needed.

1. Clone or download this repository:
   ```bash
   git clone https://github.com/<your-username>/understanding-the-self-quiz.git
   cd understanding-the-self-quiz
   ```
2. Open `index.html` in any modern browser.

Or serve it locally:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

### Deploy with GitHub Pages

1. Go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then save.
4. Your quiz will be live at `https://<your-username>.github.io/understanding-the-self-quiz/`.

## Project Structure

```
├── index.html   # Page shell and script/style includes
├── style.css    # Terminal-style theme, light/dark mode
├── script.js    # Game logic, screens, scoring, keyboard input
└── data.js      # Chapters, sections, questions, and trivia
```

## Editing the Content

All content lives in `data.js` under the global `D` object:

- `D.chapters[i].title`: chapter name
- `D.chapters[i].sections`: list of section names
- `D.chapters[i].q`: questions for that chapter
- `D.trivia[i]`: trivia facts for chapter `i`

Each question has the question text `t`, its section index `s`, and an options array `o`. **The first option in `o` is always the correct answer.** The game shuffles the choices at runtime, so you never need to reorder them yourself.

```js
{ t: "Who founded logotherapy?", s: 0, o: ["Viktor Frankl", "Sigmund Freud", "Carl Rogers", "B.F. Skinner"] }
```

## How Scoring Works

- Your score is the percentage of correct answers in a run.
- Best scores are stored per chapter, plus one for the all-chapters mix.
- Scores are saved in your browser's `localStorage` under `selfquiz-best`, so they stay on that device and browser. Clearing site data resets them.

## Disclaimer

This is an unofficial study aid made for review purposes. Always check your course materials and instructor for the authoritative content.

## License

Add a license of your choice (for example, [MIT](https://choosealicense.com/licenses/mit/)).
