# Product Requirements Document (PRD)

## Document Metadata

- **Project Name:** EngRush
- **Document Version:** 1.0.0
- **Creation Date:** 2026-08-27
- **Author:** Reyhan Septianto Ramadhan (Lead Frontend Developer & Product Designer)
- **Organization:** SMKN 1 Ciomas – English Club (EC) Digital Learning Initiative
- **Document Status:** Ready for Implementation

---

## 1. Executive Summary & Product Vision

### 1.1 Executive Summary

**EngRush** is an ultra-fast, friction-free, browser-based English micro-learning platform designed specifically for Indonesian vocational and high school students (SMP/SMA/SMK) and ESL learners. Unlike bloated language apps requiring accounts, installations, or paywalls, EngRush delivers immediate 3–5 minute high-intensity drills in visual vocabulary (**Picture Rush**) and audio comprehension (**Listening Lab**). Built on modern web standards (React 19, Vite 8, React Router v7, and Tailwind CSS), all progress, XP, and daily streaks are persisted client-side via browser `localStorage`.

### 1.2 Vision Statement

To eliminate cognitive and administrative friction in everyday English acquisition, empowering every Indonesian student with instantaneous, gamified vocabulary and listening drills accessible from any smartphone browser without barriers.

---

## 2. Problem Statement & Market Context

### 2.1 Problem Statement

- **High Onboarding Friction:** Mainstream language learning applications require mandatory signups, email verifications, app store downloads, and complex tutorial flows before the first exercise.
- **Passive Memorization:** Indonesian classroom curricula and traditional flashcard decks rely on rote memorization without real-time auditory synthesis or immediate interactive feedback loops.
- **Time & Resource Constraints:** Students have micro-windows during class breaks, commutes, or study sessions where they cannot commit to 15-minute lessons or navigate sluggish native applications on entry-level mobile devices.

### 2.2 Competitive Analysis

| Feature / Attribute | Duolingo | Quizlet | EngRush |
| :--- | :--- | :--- | :--- |
| **Authentication** | Mandatory account / social login | Mandatory login for full tracking | **Zero authentication (immediate play)** |
| **Pacing** | Long multi-part modules | Static flashcard flipping | **3–5 minute rapid micro-drills** |
| **Audio Synthesis** | Cloud-based proprietary TTS | Limited / user-recorded audio | **Native Browser Web Speech API (zero latency/cost)** |
| **Storage & Privacy** | Cloud profile / high tracking | Cloud profile | **100% Client-Side (`localStorage`), privacy-first** |
| **Target Niche** | Broad international consumer | Broad academic flashcards | **Indonesian K-12/SMK vocational & ESL learners** |
| **Monetization Barrier** | Aggressive paywalls & hearts | Subscription for ad-free/modes | **100% Free & Open Access** |

---

## 3. Target Audience & User Personas

### Persona A: The Vocational High School Student (SMK)

- **Name:** Budi Santoso (17, SMK Informatics / Multimedia)
- **Context:** Preparing for national vocational assessments, TOEIC certifications, and technical interviews.
- **Pain Points:** Needs technical and practical English vocabulary; easily distracted by long study apps; has limited mobile data.
- **Goal:** Wants rapid drills during 5-minute school breaks without logging into an account.

### Persona B: The Junior/Senior High ESL Learner (SMP/SMA)

- **Name:** Siti Rahma (15, SMA English Club Member)
- **Context:** Struggles with listening comprehension and pronunciation nuances.
- **Pain Points:** Nervous about spoken English; textbook exercises don't provide instant audio feedback.
- **Goal:** Interactive listening challenges with immediate playback and motivating streak gamification.

---

## 4. Product Objectives & Success Metrics

### 4.1 Core KPIs & Success Metrics

- **Session Completion Rate:** $\ge 80\%$ of initiated quiz rounds completed to the summary screen.
- **Average Practice Duration:** $3\text{--}5$ minutes per active daily user.
- **Retention & Streak Activation:** $\ge 40\%$ return rate for 3 consecutive days.
- **Learning Retention:** Measurable score accuracy increase ($\ge 20\%$) across repeated vocabulary sets.

---

## 5. System & Technical Architecture Constraints

### 5.1 Technology Stack

- **Framework:** React 19
- **Build Tool:** Vite 8
- **Routing:** React Router v7
- **Styling:** Tailwind CSS (utility-first, responsive design down to 320px viewport)
- **Audio Engine:** Native Browser `window.speechSynthesis` (Web Speech API)
- **State & Persistence:** Browser `window.localStorage` (zero backend dependencies)
- **Visual Rewards:** Lightweight canvas confetti celebration (`canvas-confetti`)

### 5.2 Technical Constraints & Guidelines

- **Responsive Target:** Fluid layout optimized for 320px to 430px mobile viewports up to desktop.
- **Zero Network Cost for Gameplay:** No external server calls, backend databases, or paid third-party AI APIs during quiz runtime.
- **Graceful Degradation:** Fallback handling if browser speech synthesis is unsupported or muted.

---

## 6. Functional Requirements & Feature Specifications

### 6.1 Module: Zero-Friction Onboarding & Profile

- **FR-01:** Direct entry to application without login, registration, or splash ads.
- **FR-02:** User can optionally input an alias/display name; if omitted, default to `"Learner"` or generated pseudonym (e.g., `"RushCadet #42"`).
- **FR-03:** On first visit, initialize the local state schema in `localStorage` (`engrush_user_state`).

### 6.2 Module: Picture Rush (Visual Vocabulary Drills)

- **FR-04:** Provide rounds of 5–10 randomized visual vocabulary questions.
- **FR-05:** Present high-quality contextual imagery (curated SVG/Unsplash assets) with an obscured or prompt-driven label.
- **FR-06:** Provide 4 multiple-choice options with immediate tactile feedback (green highlight on correct, red shake on incorrect).
- **FR-07:** Real-time answer breakdown showing the Indonesian translation and example contextual sentence upon selection.
- **FR-08:** Timer mechanic (10 seconds per question) for high-intensity micro-drilling.

### 6.3 Module: Listening Lab (Audio Comprehension)

- **FR-09:** Utilize native `window.speechSynthesis` to vocalize English words, idioms, or sentences in `en-US` or `en-GB`.
- **FR-10:** Interactive Audio Controls:
  - Replay button (unlimited or point-deductible).
  - Speech rate toggle: Standard ($1.0\times$) and Slow ($0.75\times$).
- **FR-11:** Interactive challenge modes:
  - Listen & Pick (choose the correct written word or definition).
  - Fill the Gap (reconstruct the missing word heard from speech).
- **FR-12:** Audio fallback indicator for unsupported browsers with transcript reveal toggle.

### 6.4 Module: Gamification & Engagement Engine

- **FR-13 (XP System):**
  - $+10\text{ XP}$ per correct answer.
  - $+5\text{ XP}$ streak combo bonus for 3+ consecutive correct answers.
- **FR-14 (Level Progression):** Dynamic level thresholds based on accumulated XP (e.g., Level 1: Novice $\rightarrow$ Level 5: Wordmaster $\rightarrow$ Level 10: Fluency Titan).
- **FR-15 (Daily Streaks):**
  - Calculate daily practice timestamps.
  - Increment streak if last practice was within $24\text{--}48$ hours.
  - Reset streak if inactivity $> 48$ hours with streak freeze recovery incentive.
- **FR-16 (Celebration FX):** Trigger multi-angle confetti animations on completing a round with $\ge 80\%$ score.

### 6.5 Module: Local State & Data Persistence

- **FR-17:** Persist all progress under key `engrush_user_state` with schema:

```json
{
  "profile": {
    "username": "Siti",
    "avatar": "default",
    "joinedAt": "2026-08-27T08:00:00.000Z"
  },
  "stats": {
    "totalXp": 450,
    "level": 3,
    "streakDays": 4,
    "lastPracticeDate": "2026-08-27",
    "completedSessions": 12,
    "accuracyRate": 88.5
  },
  "history": [
    {
      "sessionId": "ses_001",
      "mode": "picture_rush",
      "score": 5,
      "total": 5,
      "timestamp": "2026-08-27T10:15:00.000Z"
    }
  ],
  "settings": {
    "soundEnabled": true,
    "speechRate": 1.0,
    "accent": "en-US"
  }
}
```

- **FR-18:** Reset/Clear data button available in settings to wipe state cleanly.

---

## 7. User Flow & Screen Architecture

```text
+-------------------------------------------------------------------+
|                            Home Screen                            |
|  - Daily Streak & Level Status Banner                             |
|  - Quick Stat Header (XP, Streak, Completed Quizzes)             |
|  - Mode Cards: [Picture Rush] | [Listening Lab]                   |
|  - Settings Drawer (Sound, Reset Progress, About EC SMKN 1)      |
+---------------------------------+---------------------------------+
                                  |
            +---------------------+---------------------+
            |                                           |
            v                                           v
+-----------------------+                   +-----------------------+
|  Picture Rush Screen  |                   |  Listening Lab Screen |
| - 10s Timer           |                   | - Speech Play Button  |
| - Context Visual Card |                   | - Speed 1.0x / 0.75x  |
| - 4 Choice Buttons    |                   | - 4 Option Choices    |
| - Instant Feedback    |                   | - Immediate Audio FX  |
+-----------+-----------+                   +-----------+-----------+
            |                                           |
            +---------------------+---------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                       Session Results Modal                       |
|  - Score & XP Earned Summary                                      |
|  - Confetti Burst Animation (Score >= 80%)                        |
|  - Streak Increment Notification                                  |
|  - Buttons: [Play Again] | [Home Dashboard]                       |
+-------------------------------------------------------------------+
```

---

## 8. Non-Functional Requirements (NFR)

- **Performance:** Initial client load time $< 1.2\text{s}$ on 4G network; bundle size $< 250\text{KB}$ gzipped.
- **Offline Resilience:** All static assets and vocabulary sets cached or bundled directly for seamless low-connectivity operation.
- **Accessibility:** Minimum contrast ratio 4.5:1, full keyboard navigation support, ARIA labels on audio control triggers.
- **Device Support:** Responsive testing across standard mobile screen widths (320px iPhone SE up to 1440px desktop).

---

## 9. Implementation Roadmap

- **Milestone 1 (Foundations):** React 19 + Tailwind CSS setup, state schema with `localStorage` adapter, router configuration.
- **Milestone 2 (Picture Rush):** Question engine, visual card components, timer hook, feedback animations.
- **Milestone 3 (Listening Lab):** Web Speech API service wrapper, accent toggles, audio playback UI, comprehension quizzes.
- **Milestone 4 (Gamification & Polish):** Streak calculation logic, XP progression curve, confetti integration, responsive testing.
