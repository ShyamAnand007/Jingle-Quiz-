# Jingle Quiz

**Challenge Your Knowledge. Beat the Clock. Have Some Fun.**

Jingle Quiz is an interactive, multi-category quiz platform designed to make learning and testing your knowledge more engaging. It combines a festive Christmas Special with a collection of general knowledge categories, timed challenges, performance tracking, and a competitive leaderboard.

**Live Demo:** [Play Jingle Quiz](https://jingle-quiz-mu.vercel.app/)

---

## Features

- **Six Quiz Categories**
  - Christmas Special
  - Science & Technology
  - Sports
  - History & Geography
  - Movies & Entertainment
  - General Knowledge

- **Three Difficulty Levels:** Easy, Medium, and Hard.
- **Timed Challenges:** 15 seconds to answer each question.
- **10 Questions Per Challenge:** Every quiz contains 10 questions.
- **Interactive Quiz Experience:** Animated transitions, answer selection, and instant feedback.
- **Performance Tracking:** Scores, accuracy, correct answers, incorrect answers, and unanswered questions.
- **Achievements:** Unlock achievements based on your quiz performance.
- **Answer Review:** Review your responses and learn the correct answers.
- **Leaderboard:** Compete with other players.
- **Responsive Design:** Enjoy the experience across desktop and mobile devices.

## Scoring System

| Action | Points |
|---|---:|
| Correct Answer | +100 |
| Incorrect Answer | 0 |
| Unanswered | 0 |
| Maximum Score | 1000 |

Each challenge contains 10 questions, with 15 seconds available per question.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| Vite | Development and build tool |
| JavaScript | Application logic |
| CSS | Styling, animations and responsive design |
| Open Trivia Database | Quiz questions |
| Supabase | Leaderboard and score storage |
| LocalStorage | Local data and preferences |
| Vercel | Deployment and hosting |


## Question System

Jingle Quiz uses a hybrid question system:

- Open Trivia Database provides questions for supported general categories.
- Curated local questions power the Christmas Special.
- Local fallback questions help maintain quiz availability if the external API is unavailable.

## Deployment

The application is deployed using **Vercel** and connected to its GitHub repository.

Updates pushed to the connected production branch can automatically trigger a new deployment.

**Live Application:** [Jingle Quiz](https://jingle-quiz-mu.vercel.app/)

## Project Goal

The goal of Jingle Quiz is to create an enjoyable and accessible quiz experience that combines knowledge, competition, and interactive design in one platform.

Whether you're exploring science, testing your sports knowledge, revisiting history, or enjoying the Christmas Special, there's always another challenge waiting.

---

**Built with curiosity, creativity, and a little competitive spirit.**