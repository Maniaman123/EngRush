# Product Requirement Document (PRD)

---

## Document Control

| Field            | Details                   |
| ---------------- | ------------------------- |
| **Project Name** | EngRush                   |
| **Author**       | Reyhan Septianto Ramadhan |
| **Version**      | 1.0.0                     |
| **Date**         | August 2026               |
| **Status**       | Active                    |

---

## Table of Contents

1. [Executive Summary & Goals](#1-executive-summary--goals)
2. [User Personas & User Journeys](#2-user-personas--user-journeys)
3. [Functional Requirements](#3-functional-requirements)
4. [Non-Functional Requirements](#4-non-functional-requirements)
5. [Future Enhancements](#5-future-enhancements)

---

## 1. Executive Summary & Goals

### 1.1 Problem Statement

Learning English vocabulary and listening comprehension is a persistent challenge for Indonesian students. Traditional learning methods — textbooks, rote memorisation, and passive reading — lack the interactive feedback loops required for effective retention. Existing applications are either too complex, require account creation, or are not optimised for mobile-first, low-friction daily usage.

**EngRush** addresses this gap by delivering a gamified, browser-based English practice platform that requires zero installation and zero sign-up. Users can jump straight into timed vocabulary and listening challenges and track their progress locally — all within seconds.

### 1.2 Target Users

| Persona             | Description                                                                         |
| ------------------- | ----------------------------------------------------------------------------------- |
| **Students**        | Junior/senior high school or university students preparing for English exams        |
| **Self-learners**   | Adults improving conversational or written English independently                    |
| **ESL Enthusiasts** | English-as-a-Second-Language learners seeking engaging, low-commitment daily drills |

### 1.3 Core Objectives

- **O-01** — Provide two distinct challenge modes (Picture Rush & Listening Lab) to cover visual-vocabulary and audio-comprehension skills.
- **O-02** — Deliver immediate, gamified feedback through XP points, level progression, streaks, and confetti rewards.
- **O-03** — Maintain a frictionless experience: no login required, state persisted locally via `localStorage`.
- **O-04** — Ensure the application is fully responsive and accessible, targeting a mobile-first audience.
- **O-05** — Enable offline-capable progress tracking so users can continue learning without a stable internet connection.

---

## 2. User Personas & User Journeys

### 2.1 Primary Persona — "Dinda" (The Busy Student)

- **Age**: 17 years old, Senior High School (SMA)
- **Device**: Android smartphone
- **Goal**: Improve English vocabulary score for university entrance exams
- **Pain Point**: No time for full study sessions; needs 5-minute micro-learning bursts
- **Motivator**: Visual progress (XP bar, level badge, streak counter)

### 2.2 Secondary Persona — "Budi" (The Self-Learner)

- **Age**: 25 years old, fresh graduate
- **Device**: Laptop / Desktop
- **Goal**: Improve listening comprehension for a job interview
- **Pain Point**: Can't afford language courses; needs free, quality practice material
- **Motivator**: Listening exercises with transcript toggling and playback speed control

---

### 2.3 End-to-End User Journey

```text
+---------------------------------------------------------------------+
|                         USER JOURNEY FLOW                           |
+---------------------------------------------------------------------+

  [ENTRY]
     |
     v
+--------------+
|  Landing /   |  Route: /
|  Dashboard   |  Displays: XP bar, Level badge, Streak counter,
|              |  "Start" CTA button
+------+-------+
       |  User taps "Start" or selects a mode
       v
+----------------------+
|   Mode Selection     |  User chooses between:
|                      |  (1) Picture Rush  ->  Route: /picture-rush
|                      |  (2) Listening Lab ->  Route: /listening
+------+---------------+
       |
       +------------------------------+
       |                              |
       v                              v
+-----------------+          +--------------------+
|  Picture Rush   |          |   Listening Lab    |
|  Challenge      |          |   Challenge        |
|                 |          |                    |
| * Image shown   |          | * Audio plays      |
| * Audio trigger |          | * Transcript toggle|
| * 4 MCQ options |          | * Speed control    |
| * Explanation   |          | * 4 MCQ options    |
|   modal/box     |          | * Answer verified  |
+--------+--------+          +----------+---------+
         |                             |
         +-------------+---------------+
                       |  Quiz completed (all questions answered)
                       v
              +-----------------+
              |  Result Screen  |  Route: /result
              |                 |
              | * Score display |
              | * XP earned     |
              | * Accuracy %    |
              | * Confetti      |
              |   (if passing)  |
              +--------+--------+
                       |  User taps "Back to Dashboard" or "Try Again"
                       v
              +-----------------+
              |   Dashboard     |  Route: /
              |   (Updated)     |
              |                 |
              | * New XP added  |
              | * Level check   |
              | * Streak +1     |
              +-----------------+
```

---

## 3. Functional Requirements

### FR-01 — Authentication & Local State Management

| Attribute       | Detail                                                                                                                             |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **ID**          | FR-01                                                                                                                              |
| **Title**       | Auth & Local State                                                                                                                 |
| **Priority**    | P0 — Must Have                                                                                                                     |
| **Description** | The application shall persist user progress data in the browser's `localStorage` without requiring any server-side authentication. |

**Acceptance Criteria:**

- **FR-01.1** — On first visit, the system shall initialise `localStorage` with default values: `xp: 0`, `level: 1`, `streak: 0`, `lastPlayedDate: null`.
- **FR-01.2** — After each completed session, XP gain, current level, and streak count shall be written to `localStorage` before navigating to the Result screen.
- **FR-01.3** — On application mount, the system shall read from `localStorage` and restore the user's last known state.
- **FR-01.4** — **Streak Logic**: The streak counter shall increment by 1 if the `lastPlayedDate` is exactly 1 calendar day before the current date. If the gap is more than 1 day, the streak shall reset to 1. If the user plays multiple sessions on the same day, the streak shall not change.
- **FR-01.5** — **Level Progression**: The system shall define level thresholds (e.g., Level 2 at 100 XP, Level 3 at 250 XP, etc.). When accumulated XP crosses a threshold, the displayed level badge shall update immediately.

---

### FR-02 — Dashboard & Navigation

| Attribute       | Detail                                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------------------- |
| **ID**          | FR-02                                                                                                         |
| **Title**       | Dashboard Navigation                                                                                          |
| **Priority**    | P0 — Must Have                                                                                                |
| **Description** | The application shall use client-side routing to match specific URL paths to their corresponding views/pages. |

**Route Map:**

| Route           | Component / View | Description                               |
| --------------- | ---------------- | ----------------------------------------- |
| `/`             | `Dashboard`      | Home screen with stats and mode selection |
| `/picture-rush` | `PictureRush`    | Picture vocabulary challenge view         |
| `/listening`    | `ListeningLab`   | Audio listening challenge view            |
| `/result`       | `Result`         | Post-quiz evaluation screen               |

**Acceptance Criteria:**

- **FR-02.1** — Navigating to an unrecognised route shall redirect the user to `/` (Dashboard).
- **FR-02.2** — The active route shall be reflected in the browser URL bar without full-page reloads (SPA routing).
- **FR-02.3** — The Dashboard shall display the user's current XP, level, and streak prominently.
- **FR-02.4** — Mode selection cards (Picture Rush, Listening Lab) shall be tappable/clickable and navigate to their respective routes.

---

### FR-03 — Picture Rush Engine

| Attribute       | Detail                                                                                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **ID**          | FR-03                                                                                                                                                  |
| **Title**       | Picture Rush Engine                                                                                                                                    |
| **Priority**    | P0 — Must Have                                                                                                                                         |
| **Description** | A timed multiple-choice quiz engine where users identify English vocabulary from images, supported by audio pronunciation and contextual explanations. |

**Acceptance Criteria:**

- **FR-03.1 — Image Rendering**: Each question shall display a high-quality image relevant to the target vocabulary word. Images shall be rendered responsively and shall not exceed the viewport width.
- **FR-03.2 — Audio Pronunciation**: A dedicated "Pronounce" button shall trigger the browser's **Web Speech API** (`SpeechSynthesis`) to read aloud the correct English word. The language shall be set to `en-US`.
- **FR-03.3 — Explanation Modal/Box**: After the user selects an answer (correct or incorrect), an explanation panel shall appear below or as a modal. It shall contain: the correct word, its phonetic transcription, part of speech, and a usage example sentence.
- **FR-03.4 — Answer Checking Logic**: Upon selecting an option, the system shall immediately evaluate the choice:
  - Correct answer → option highlighted **green**, explanation shown, XP tracked.
  - Incorrect answer → selected option highlighted **red**, correct option highlighted **green**, explanation shown.
- **FR-03.5** — The user shall not be able to change their answer after submission.
- **FR-03.6** — A "Next" button shall appear after answer submission to advance to the next question.
- **FR-03.7** — Question data shall be loaded from `src/data/` and randomised per session.

---

### FR-04 — Listening Lab Engine

| Attribute       | Detail                                                                                                                                   |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**          | FR-04                                                                                                                                    |
| **Title**       | Listening Lab Engine                                                                                                                     |
| **Priority**    | P0 — Must Have                                                                                                                           |
| **Description** | A listening comprehension engine that plays synthesised or pre-recorded audio and tests the user's ability to understand spoken English. |

**Acceptance Criteria:**

- **FR-04.1 — Speech Synthesis Player**: The engine shall use the **Web Speech API** (`SpeechSynthesis`) to play the question's audio passage. A "Play" button shall trigger playback and change to a "Stop" state during speech.
- **FR-04.2 — Transcript Visibility Toggle**: A "Show Transcript" / "Hide Transcript" toggle button shall be available. The transcript of the spoken passage shall be hidden by default and shown only upon user request.
- **FR-04.3 — Playback Speed State**: The user shall be able to select playback speed from three discrete options:
  - `0.75x` — Slow
  - `1.0x` — Normal (default)
  - `1.25x` — Fast
    The selected speed shall apply to the next or current replay of the audio.
- **FR-04.4 — Option Verification**: Multiple-choice answer selection and verification shall follow the same logic as FR-03.4.
- **FR-04.5** — The audio shall be re-playable an unlimited number of times before the user submits their answer.
- **FR-04.6** — Question data shall be loaded from `src/data/` and may be randomised per session.

---

### FR-05 — Evaluation & Rewards

| Attribute       | Detail                                                                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**          | FR-05                                                                                                                                             |
| **Title**       | Evaluation & Rewards                                                                                                                              |
| **Priority**    | P0 — Must Have                                                                                                                                    |
| **Description** | After completing a quiz session, the system shall calculate a final score, award XP, and provide visual celebration for high-performing sessions. |

**Acceptance Criteria:**

- **FR-05.1 — Dynamic Score Calculation**: The final score shall be calculated as `(correct answers / total questions) x 100`, rounded to the nearest integer. This percentage shall be displayed prominently on the Result screen.
- **FR-05.2 — XP Multiplier Based on Accuracy**:

  | Accuracy Range | XP Multiplier | Base XP per Question |
  | -------------- | ------------- | -------------------- |
  | 90% - 100%     | 1.5x          | 10 XP                |
  | 70% - 89%      | 1.0x          | 10 XP                |
  | 50% - 69%      | 0.75x         | 10 XP                |
  | Below 50%      | 0.5x          | 10 XP                |

  Example: 8/10 correct = 80% accuracy -> `8 x 10 x 1.0 = 80 XP earned`.

- **FR-05.3 — Confetti Trigger**: A confetti animation shall be triggered automatically when the user achieves an accuracy of **70% or above**.
- **FR-05.4** — The Result screen shall display: final score %, XP earned this session, total accumulated XP, current level, and a summary of correct vs incorrect answers.
- **FR-05.5** — Two action buttons shall be present: **"Try Again"** (resets and replays the same mode) and **"Back to Dashboard"** (navigates to `/`).

---

## 4. Non-Functional Requirements

### NFR-01 — Performance

| ID       | Requirement                                                                                                      |
| -------- | ---------------------------------------------------------------------------------------------------------------- |
| NFR-01.1 | The initial page load (First Contentful Paint) shall complete in **under 1 second** on a standard 4G connection. |
| NFR-01.2 | Vite's production build shall be used for deployment to ensure code splitting, minification, and tree-shaking.   |
| NFR-01.3 | Image assets shall be compressed and served in modern formats (WebP preferred) to minimise bandwidth usage.      |

### NFR-02 — Accessibility

| ID       | Requirement                                                                                                                                                 |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NFR-02.1 | All audio control buttons (Play, Stop, Repeat, Speed selector) shall include descriptive **ARIA labels** (e.g., `aria-label="Play audio at normal speed"`). |
| NFR-02.2 | All interactive elements shall be keyboard-navigable (Tab, Enter, Space).                                                                                   |
| NFR-02.3 | Colour contrast ratios shall meet **WCAG 2.1 AA** standards (minimum 4.5:1 for normal text).                                                                |
| NFR-02.4 | Images used as question stimuli shall include meaningful `alt` text describing the depicted vocabulary concept.                                             |

### NFR-03 — Responsiveness

| ID       | Requirement                                                                                                              |
| -------- | ------------------------------------------------------------------------------------------------------------------------ |
| NFR-03.1 | The UI shall be **mobile-first** and fully functional on screens from 320px width and above.                             |
| NFR-03.2 | All quiz cards, buttons, and modals shall adapt gracefully to tablet (768px) and desktop (1024px+) breakpoints.          |
| NFR-03.3 | Touch targets (buttons, option cards) shall be a minimum of **44x44px** as per Apple HIG and Material Design guidelines. |

### NFR-04 — Reliability

| ID       | Requirement                                                                                                                                               |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NFR-04.1 | All user progress data stored in `localStorage` shall remain intact across browser restarts and tab closures.                                             |
| NFR-04.2 | The application shall function in **offline mode** after the initial load, as question data is bundled with the app.                                      |
| NFR-04.3 | The system shall gracefully handle `localStorage` being unavailable (e.g., private browsing) by falling back to in-memory session state without crashing. |

---

## 5. Future Enhancements

The following features are out of scope for version 1.0.0 but are identified as high-value candidates for future releases.

| ID    | Feature                        | Description                                                                                                        | Priority |
| ----- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------ | -------- |
| FE-01 | Firebase Authentication        | Integrate Google Sign-In via Firebase Auth to allow users to persist progress across devices and browsers.         | High     |
| FE-02 | Global Multiplayer Leaderboard | Real-time leaderboard backed by Firestore, allowing users to compete globally or within friend groups.             | High     |
| FE-03 | Customisable Quiz Decks        | Allow users or teachers to create, save, and share custom question sets via a simple in-app editor or JSON import. | Medium   |
| FE-04 | Push Notifications / Reminders | Daily streak reminder notifications via the Web Push API to encourage habit formation.                             | Medium   |
| FE-05 | Dark / Light Theme Toggle      | User-configurable theme preference stored in `localStorage`.                                                       | Low      |
| FE-06 | Analytics Dashboard            | Detailed per-session performance charts (accuracy trends, time-per-question) rendered in the Dashboard.            | Low      |

---

End of Document — EngRush PRD v1.0.0
