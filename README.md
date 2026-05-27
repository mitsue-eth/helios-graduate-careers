# Graduate Power Trading Analyst — demo career page

A single-role candidate page, deployed for the **SEFE HR Town Hall** as a live demo.

It is the **output of a reusable AI skill, `job-brief → career-page`**, run on a 6-line rough
hiring brief. The skill turns a messy brief into a set of recruiting artifacts plus a
candidate-facing page — and it's re-runnable: point it at the next role and it produces the
next page the same way.

The repo mirrors the skill's output structure:

```
00_input/job-brief.md              the rough 6-line brief (the input)
01_role-foundation/                refined role summary
02_candidate-persona/              the ideal candidate
03_messaging/                      candidate-facing value proposition
05_assets/                         hero/portrait image prompt (placeholder)
06_review/                         human-review checklist (gate before publishing)
src/                               the candidate web page (this React app = 04_web output)
```

**"Helios Energy" is fictional** and all content is illustrative — **no real company or
candidate data is used**. Pending human review before any real use.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

Deployed on Vercel.
