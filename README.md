# Jingle Quiz
A six-category quiz with 10 questions, 15 seconds each, achievements, answer review and a leaderboard.

## Run
`npm install` then `npm run dev`

## Global leaderboard
1. Create a Supabase project and run `supabase/schema.sql` in its SQL editor.
2. Copy `.env.example` to `.env`, add the project URL and anon (publishable) key, restart.
Without these, scores stay in this browser.

Scores come from the client and are not tamper-proof.

## Questions
Christmas is local. Other categories use Open Trivia DB, with a local fallback set (same set for every difficulty).

## Deploy
Vercel: Vite preset, add the two environment variables.
