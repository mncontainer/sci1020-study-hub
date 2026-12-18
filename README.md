# SCI 1020 — Scientific Thinking Final Exam Notebook (Fall 2026 · AUC)

Live site: https://mncontainer.github.io/sci1020-study-hub/

An exam-first study hub built around Prof. Youssef Abdel Aziz's 15 Dec email listing the four final-exam areas:

1. Research validity & research methods
2. Case studies seen in class
3. Central tendency statistics
4. Document study (e.g., major assignments)

## Source priority

**Tier 1: core exam sources (shown first, everywhere)**

| # | Drive file | Where it lives in the app |
|---|---|---|
| 1 | `Final Exam Topics Email - Youssef Abdel Aziz.jpg` | **Exam Plan**: the 4 areas + study order |
| 2 | `Statistics Quiz Questions and Answers` | **Stats**: corrected key (Q1 C · Q2 A · Q3 B Median · Q4 B · Q5 histogram with touching bars). Canvas auto-graded Q1/Q3/Q4 wrong, so the professor's feedback is used |
| 3 | `Validity Assignment Instructions & Professor Feedback` | **Validity Lab**: 4 exercises + the **"How Not to Lose Points"** deductions checklist |
| 4 | `Case Study - The Great Parking Debate.pdf` | **Parking Case**: Observation → Experiment → Survey chain with all data |
| 5 | `Research Methods - Dr. Fady Michel.pdf` | **Methods**: 5 methods, causation boundary, nicotine setups, correlation degrees |

**Tier 2: supporting lecture insights (brief expandable callouts in Q1–Q4 Guides) + Outlining Workshop (`Outlining Workshop - Engy Mito.pptx` under Q4).**

**Tier 3: de-emphasized.** `Week 9_Bioethics_FALL 2026 FINAL.pdf` and `Week 13.pdf` (Brain Health) come from another professor's biomedical section and are kept only in **Lecture Backup**.

## Sections

- **Exam Plan**: the email, must-know bullets per area, deductions checklist, study order, readiness meter.
- **Q1–Q4 Guides**: each exam area structured as **What You Must Know → How It Could Come → Step-by-Step Solved Example → Related Lectures** (with Tier 2 callouts and Q4 Outlining).
- **Validity Lab**: 4-type framework, all 4 exercises (submitted answer → deduction → full-marks answer), self-test mode, deduction summary.
- **Methods**: lean method cards (2–3 pros/cons each), nicotine setups ranked, interactive correlation explorer.
- **Parking Case**: interactive 3-stage chain, result bars, the case's own questions, other in-class cases.
- **Stats**: corrected key, the official 5-question quiz, histogram rules, mean-vs-median outlier demo.
- **Practice**: **Sample Finals A & B** (4 multi-part written-heavy questions, 120-min timer, inline SVG charts, auto-save, `.md` AI grading packet export), **Flashcards** (filterable by Q1–Q4 or All), and **Quick-Check Quiz**.

Progress is saved in the browser via `localStorage`; no login needed.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds with Vite and publishes `dist/` to GitHub Pages.
