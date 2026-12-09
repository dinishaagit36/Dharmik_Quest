# धार्मिकQuest (DharmicQuest)

An interactive quiz web application that tests your knowledge of timeless Hindu mythology, traditions and beliefs, in both **English** and **Devanagari**. Players choose between two game modes: a **Multiple-Choice Question (MCQ) Round** and a **Type-to-Answer Challenge**.

**Live demo:** [https://dinishaagit36.github.io/Dharmik_Quest/](https://dinishaagit36.github.io/Dharmik_Quest/)

---

## Features

- **Bilingual throughout.** Every question, option, answer and explanation appears in English and Devanagari.
- **Two game modes**
  - **Divine Choices (MCQ Round):** 3 minutes, four options per question, one chance per question.
  - **Wisdom Trial (Type-to-Answer Challenge):** 2 minutes, type a short answer in English or Devanagari, two chances per question.
- **239 questions** drawn from the Ramayana, the Mahabharata and the sacred Dhams: 102 multiple-choice and 137 typed-answer questions.
- **Forgiving answer checker.** Spelling does not need to be exact, titles such as *Lord*, *Shree* and *Maharishi* are ignored, a partial name counts, and English or Devanagari input is both accepted.
- **Lifelines.** 50:50 in the MCQ round (3 per round) and a Hint in the typed round.
- **Scoring and streaks.** +3 marks per correct MCQ answer, +5 per correct typed answer, −1 for skipping or using a lifeline, plus a live streak counter.
- **Explanation after every question** so players learn while they play.
- **Review and share.** Review all answers at the end of a round and share your score (native share sheet, or copied to the clipboard).
- **Synthesised sound.** Ambient pad, temple bells, conch and feedback sounds are generated live with the Web Audio API, so there are no audio files to load. A mute button is built in.
- **Responsive and accessible.** Works on phones, tablets and desktops, with ARIA labels and keyboard support (press Enter to continue).

## How to play

1. Open the app and press **Start Quest**.
2. Pick a round: **Divine Choices** or **Wisdom Trial**.
3. Read the rules, press **Begin**, and answer before the clock hits 0:00.
4. After each question you see the correct answer and an explanation. Press **Next** or **Enter**.
5. At the end, review your answers, share your score, or play another round.

| Mode | Time | Input | Chances | Correct | Skip / lifeline |
|---|---|---|---|---|---|
| Divine Choices | 3 min | Pick 1 of 4 | 1 | +3 | −1 |
| Wisdom Trial | 2 min | Type the answer | 2 | +5 | −1 |

## Built with

- HTML5
- CSS3
- JavaScript (vanilla, no framework or build step)
- Web Audio API
- Google Fonts (Cinzel, Cormorant Garamond, Tiro Devanagari Sanskrit, Yatra One)
- Claude AI

## Project structure

```
Dharmik_Quest_App/
├── index.html        # Interface, styles and game logic
├── quiz_data.js      # All questions, options, answers and explanations
├── matcher.js        # Forgiving answer-matching engine (spelling, titles, script)
├── HOW_TO_EDIT.txt   # Short guide to editing questions
└── assets/
    ├── background.jpg
    ├── landing.jpg
    └── logo.webp
```

## Run locally

No installation is needed. Open `index.html` in any modern browser.

For a local server instead:

```bash
# Python
python -m http.server 8000

# or Node
npx serve .
```

Then visit `http://localhost:8000`.

## Customising the quiz

All content lives in `quiz_data.js`.

- `categories[0]` (`normal`): typed-answer questions
- `categories[1]` (`mcq`): multiple-choice questions

A typed question looks like this:

```js
{
  "id": "N001",
  "question": { "en": "English question", "ne": "देवनागरी प्रश्न" },
  "answer": {
    "en": "Bharata",
    "ne": "भरत",
    "accepted": ["Bharata", "भरत"]   // add other spellings here
  },
  "explanation": { "en": "...", "ne": "..." }
}
```

Round length and marks can be changed in the `MODES` object inside `index.html` (`secs`, `ok`, `skip`, `tries`). See `HOW_TO_EDIT.txt` for the full guide, and keep every comma, quote and bracket as in the other entries.

## Deployment (GitHub Pages)

1. Push the project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute or two the site is live at `https://dinishaagit36.github.io/Dharmik_Quest/`.

## Author

**Dinisha Gnyawali**
[LinkedIn](https://www.linkedin.com/in/dinisha-gnyawali-9b1042317/) · [GitHub](https://github.com/dinishaagit36)

## Acknowledgements

Built with the assistance of Claude AI. Questions are inspired by the Ramayana, the Mahabharata and traditional Dham pilgrimage knowledge. Please verify any scriptural detail against authoritative texts before relying on it.
