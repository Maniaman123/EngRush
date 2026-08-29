# Standard Operating Procedures (SOP) — EngRush

---

## Document Control

| Field            | Details                   |
| ---------------- | ------------------------- |
| **Project Name** | EngRush                   |
| **Author**       | Reyhan Septianto Ramadhan |
| **Version**      | 1.0.0                     |
| **Date**         | August 2026               |
| **Audience**     | Developers & QA Engineers |

---

## Table of Contents

1. [Development & Environment Setup](#1-development--environment-setup)
2. [Git Workflow & Branching Strategy](#2-git-workflow--branching-strategy)
3. [Quality Assurance & Unit Testing](#3-quality-assurance--unit-testing)
4. [Build & Deployment Procedures](#4-build--deployment-procedures)
5. [Maintenance & Bug Reporting](#5-maintenance--bug-reporting)

---

## 1. Development & Environment Setup

### 1.1 Prerequisites — Node.js & NPM

Ensure the following versions are installed before cloning the repository:

| Tool        | Required Version | Notes                                     |
| ----------- | ---------------- | ----------------------------------------- |
| **Node.js** | >= 18.x (LTS)    | Recommended: Node 20 LTS (Iron)           |
| **npm**     | >= 9.x           | Bundled with Node.js 18+                  |
| **Vite**    | >= 5.x           | Installed automatically via `npm install` |

**Verify installed versions:**

```bash
node --version    # Should print: v18.x.x or higher
npm --version     # Should print: 9.x.x or higher
```

> **Note:** Using `nvm` (Node Version Manager) is strongly recommended to switch Node versions per project. Run `nvm use 20` before starting.

---

### 1.2 Initial Project Setup

```bash
# 1. Clone the repository
git clone https://github.com/<org>/engrush.git
cd engrush

# 2. Install all dependencies
npm install

# 3. Start the development server
npm run dev
```

The development server will start at `http://localhost:5173` (Vite default).

---

### 1.3 Environment Variables

EngRush v1.0.0 operates entirely client-side and does **not** require a `.env` file for core functionality. All data is loaded from `src/data/` and state is managed via `localStorage`.

For future Firebase integration (see FE-01 in PRD), the following variables will be required:

```env
# .env.local (DO NOT commit to version control)
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

> **Security Rule:** Never commit `.env.local` or any file containing secret keys to version control. Ensure `.env*.local` is listed in `.gitignore`.

---

### 1.4 Code Formatting & Linting Rules

All contributors must adhere to the following code quality standards:

#### ESLint

ESLint is configured for this project. Run linting before every commit:

```bash
npm run lint
```

Key rules enforced:

- `react/prop-types` — All component props must be documented.
- `no-unused-vars` — No unused variables allowed.
- `no-console` — `console.log` is flagged as a warning; remove before merging.
- `react-hooks/rules-of-hooks` — Hooks must only be called at the top level.
- `react-hooks/exhaustive-deps` — Effect dependency arrays must be complete.

#### Prettier (Code Formatting)

```bash
npm run format
```

Configuration (`.prettierrc`):

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100
}
```

#### Pre-commit Hook

It is strongly recommended to install Husky to run lint and format checks automatically before every commit:

```bash
npx husky install
```

---

## 2. Git Workflow & Branching Strategy

### 2.1 Branch Naming Convention

| Branch Type | Pattern                | Example                        |
| ----------- | ---------------------- | ------------------------------ |
| Production  | `main`                 | `main`                         |
| Feature     | `feature/<short-name>` | `feature/listening-speed-ctrl` |
| Bug Fix     | `fix/<short-name>`     | `fix/streak-reset-bug`         |
| Hotfix      | `hotfix/<short-name>`  | `hotfix/xp-calculation-error`  |
| Chore/Docs  | `chore/<short-name>`   | `chore/update-readme`          |
| Release     | `release/v<semver>`    | `release/v1.1.0`               |

### 2.2 Branch Protection Rules — `main`

- Direct pushes to `main` are **forbidden**.
- All changes must be submitted via a **Pull Request (PR)**.
- PRs require a minimum of **1 approving review** before merging.
- All CI checks (lint, build) must pass before a PR can be merged.
- Squash and Merge is the preferred merge strategy to maintain a clean history.

### 2.3 Standard Development Workflow

```bash
1. Pull latest main
   git checkout main && git pull origin main

2. Create a feature branch
   git checkout -b feature/my-new-feature

3. Make changes, then stage and commit
   git add .
   git commit -m "feat(picture-rush): add explanation modal animation"

4. Push to remote
   git push origin feature/my-new-feature

5. Open a Pull Request on GitHub targeting `main`

6. Address review comments

7. Merge after approval (Squash and Merge)

8. Delete the feature branch after merge
```

### 2.4 Commit Message Standards

All commit messages must follow the **Conventional Commits** specification:

```text
<type>(<scope>): <short description>

[optional body]
[optional footer]
```

**Types:**

| Type       | When to Use                                        |
| ---------- | -------------------------------------------------- |
| `feat`     | A new feature is introduced                        |
| `fix`      | A bug is fixed                                     |
| `docs`     | Documentation changes only                         |
| `style`    | CSS/formatting changes (no logic change)           |
| `refactor` | Code restructure without feature or bug change     |
| `test`     | Adding or modifying tests                          |
| `chore`    | Build process, dependency updates, tooling changes |
| `perf`     | Performance improvements                           |

**Examples:**

```bash
feat(listening-lab): add transcript toggle with animation
fix(fr-01): correct streak reset logic for multi-day gap
chore(deps): upgrade vite from 4.x to 5.x
docs(prd): add FR-05 XP multiplier table
```

---

## 3. Quality Assurance & Unit Testing

### 3.1 Manual QA Test Matrix

The following test cases cover all core user flows. Each test must be executed and verified before every release.

| Test ID  | Feature Area         | Test Case Description                                            | Preconditions                               | Steps to Reproduce                                                                                                                    | Expected Result                                                                                    | Status  |
| -------- | -------------------- | ---------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------- |
| NAV-001  | Navigation / Routing | Navigating to an unknown URL redirects to Dashboard              | App running at `localhost:5173`             | 1. Open browser. 2. Navigate to `localhost:5173/unknown-page`.                                                                        | Browser redirects to `/` and the Dashboard view is displayed.                                      | Pending |
| DASH-001 | Dashboard            | Dashboard correctly displays persisted XP, level, and streak     | `localStorage` contains saved user data     | 1. Complete a quiz session. 2. Close and reopen the browser tab. 3. Navigate to `localhost:5173/`.                                    | XP, level, and streak values match the values from the previous session.                           | Pending |
| PIC-001  | Picture Rush         | Correct answer highlights green and shows explanation box        | On the `/picture-rush` route                | 1. Start Picture Rush. 2. Read the image. 3. Select the correct answer option.                                                        | Selected option turns green. Explanation panel appears with word, phonetics, and example sentence. | Pending |
| PIC-002  | Picture Rush         | Incorrect answer highlights red; correct answer highlights green | On the `/picture-rush` route                | 1. Start Picture Rush. 2. Deliberately select a wrong answer option.                                                                  | Selected option turns red. The correct option turns green. Explanation panel appears.              | Pending |
| LIS-001  | Listening Lab        | Audio plays on "Play" button click; stops on "Stop" click        | On the `/listening` route                   | 1. Start Listening Lab. 2. Click the "Play" button. 3. Verify audio plays. 4. Click the "Stop" button.                                | Audio starts immediately on Play. Button label changes to "Stop". Audio stops on Stop click.       | Pending |
| LIS-002  | Listening Lab        | Playback speed selection changes the speech rate                 | On the `/listening` route                   | 1. Start Listening Lab. 2. Select speed `0.75x`. 3. Click "Play" and observe speech rate. 4. Repeat for `1.0x` and `1.25x`.           | Speech rate is noticeably slower at 0.75x and faster at 1.25x compared to 1.0x.                    | Pending |
| RES-001  | Result Screen        | Score percentage is calculated correctly                         | Completed a 10-question quiz with 7 correct | 1. Complete any quiz mode, answering exactly 7 out of 10 correctly. 2. Navigate to Result screen.                                     | Score displayed is `70%`.                                                                          | Pending |
| RES-002  | Result Screen        | Confetti animation triggers on score >= 70%                      | On the `/result` route with score >= 70     | 1. Complete a quiz with 7 or more correct answers out of 10. 2. View the Result screen.                                               | Confetti animation fires automatically upon Result screen load.                                    | Pending |
| RES-003  | Result Screen        | "Back to Dashboard" updates XP and level on Dashboard            | On the `/result` route with XP earned       | 1. Complete any quiz mode. 2. On the Result screen, note the XP earned. 3. Click "Back to Dashboard". 4. Verify the Dashboard XP bar. | Dashboard XP bar reflects the newly added XP. Level badge updates if a threshold was crossed.      | Pending |

---

### 3.2 Running Automated Tests

> Note: Automated unit/integration tests are planned for v1.1.0. This section will be updated upon framework selection (Vitest + React Testing Library is the recommended stack).

For future implementation, run tests with:

```bash
npm run test          # Run all tests
npm run test:watch    # Watch mode for development
npm run test:coverage # Generate coverage report
```

---

## 4. Build & Deployment Procedures

### 4.1 Production Build Procedure

Execute the following steps to generate a production-ready bundle using Vite:

```bash
# Step 1: Ensure dependencies are up to date
npm install

# Step 2: Run linting — fix all errors before building
npm run lint

# Step 3: Generate the production bundle
npm run build
```

The output will be placed in the `dist/` directory. Verify the following:

- `dist/index.html` exists.
- `dist/assets/` contains minified JS and CSS files.
- No build errors or warnings are present in the terminal output.

**Pre-build checklist:**

- [ ] All feature branches have been merged to `main`.
- [ ] `npm run lint` passes with zero errors.
- [ ] All QA tests in Section 3.1 are marked "Pass".
- [ ] `package.json` version number has been bumped appropriately (semver).
- [ ] `CHANGELOG.md` has been updated with release notes.

---

### 4.2 Local Build Preview

Before deploying, preview the production build locally:

```bash
npm run preview
```

This serves the `dist/` folder at `http://localhost:4173`. Verify all routes and features function as expected in production mode.

---

### 4.3 Firebase Hosting Deployment

EngRush is deployed to Firebase Hosting. Follow these steps exactly:

**Step 1 — Install Firebase CLI** (first-time setup only):

```bash
npm install -g firebase-tools
```

**Step 2 — Log in to Firebase**:

```bash
firebase login
```

Authenticate using the Google account associated with the Firebase project.

**Step 3 — Initialise Firebase** (first-time setup only):

```bash
firebase init hosting
```

During initialisation, configure as follows:

| Prompt                               | Answer                |
| ------------------------------------ | --------------------- |
| Public directory                     | `dist`                |
| Configure as single-page app?        | `Yes`                 |
| Set up automatic builds with GitHub? | `No` (manual for now) |
| Overwrite `dist/index.html`?         | `No`                  |

This creates `firebase.json` and `.firebaserc` in the project root.

**Step 4 — Build the production bundle**:

```bash
npm run build
```

**Step 5 — Deploy to Firebase Hosting**:

```bash
firebase deploy --only hosting
```

Expected terminal output on success:

```text
=== Deploying to 'engrush-app'...
i  deploying hosting
i  hosting[engrush-app]: beginning deploy...
i  hosting[engrush-app]: found 12 files in dist
+  hosting[engrush-app]: file upload complete
+  hosting[engrush-app]: finalizing version...
+  Deploy complete!

Project Console: https://console.firebase.google.com/project/engrush-app/overview
Hosting URL: https://engrush-app.web.app
```

**Post-deployment verification checklist:**

- [ ] Open the Hosting URL in an incognito browser window.
- [ ] Verify the Dashboard loads at `/`.
- [ ] Verify `/picture-rush` and `/listening` routes are accessible.
- [ ] Verify `localStorage` persistence works after page refresh.
- [ ] Verify audio playback (Web Speech API) is functional.
- [ ] Test on at least one mobile device or using Chrome DevTools device emulation.

---

### 4.4 Rollback Procedure

If a deployment introduces a critical bug, roll back to the previous version via the Firebase Console:

1. Go to [Firebase Console](https://console.firebase.google.com/) > **Hosting** > **Release History**.
2. Find the last stable release.
3. Click the three-dot menu > **Rollback**.

---

## 5. Maintenance & Bug Reporting

### 5.1 Updating Question Datasets

All quiz question data is stored in the `src/data/` directory as JavaScript or JSON files. Follow this procedure when adding, editing, or removing questions:

**File locations:**

| Mode          | Data File Path                   |
| ------------- | -------------------------------- |
| Picture Rush  | `src/data/pictureQuestions.js`   |
| Listening Lab | `src/data/listeningQuestions.js` |

**Procedure for adding new questions:**

1. Open the relevant data file in `src/data/`.
2. Append a new question object following the existing schema:

   ```javascript
   // Picture Rush question schema example
   {
     id: 'pic-011',
     image: '/images/questions/bicycle.webp',
     correctAnswer: 'Bicycle',
     options: ['Bicycle', 'Motorcycle', 'Scooter', 'Tricycle'],
     explanation: {
       word: 'Bicycle',
       phonetic: '/ˈbaɪ.sɪ.kəl/',
       partOfSpeech: 'noun',
       example: 'She rides her bicycle to school every morning.',
     },
   }
   ```

3. Ensure the new `id` is unique across all questions in the file.
4. If the question uses a new image, place the compressed WebP image in `public/images/questions/`.
5. Run `npm run dev` and manually verify the new question appears correctly.
6. Submit a PR with branch type `chore/` (e.g., `chore/add-new-pic-questions`).

---

### 5.2 Logging UI Issues

When reporting a UI bug, include the following information in the GitHub Issue:

```text
**Title:** [UI] Brief description of the bug

**Environment:**
- Browser: (e.g., Chrome 126, Safari 17, Firefox 128)
- OS: (e.g., Windows 11, Android 14, iOS 17)
- Screen size: (e.g., 375px - iPhone 14, 1440px - Desktop)
- App Version: (e.g., v1.0.0)

**Steps to Reproduce:**
1. Navigate to [route]
2. Perform [action]
3. Observe [what happens]

**Expected Result:**
[What should happen]

**Actual Result:**
[What actually happens]

**Screenshots / Screen Recording:**
[Attach if available]
```

---

### 5.3 Logging Audio Issues

Audio issues involving the Web Speech API require additional diagnostic information:

```text
**Title:** [AUDIO] Brief description of the audio bug

**Environment:**
- Browser: (Chrome-based browsers have the most complete SpeechSynthesis support)
- Voice/Language: (e.g., en-US Google, Microsoft David)

**Specific Details:**
- Does the audio play at all? (Yes / No / Sometimes)
- Which playback speed was selected? (0.75x / 1.0x / 1.25x)
- Does the issue reproduce consistently or intermittently?
- Browser console errors: (paste any errors from DevTools > Console)

**Steps to Reproduce:**
[Detailed steps]
```

> **Known Limitation:** The Web Speech API's `SpeechSynthesis` has inconsistent behaviour across browsers. Firefox may require the user to interact with the page before speech is allowed. Safari on iOS may have additional restrictions. Document all such environment-specific limitations in the issue.

---

### 5.4 Bug Severity Classification

| Severity | Label         | Description                                                | Target Resolution |
| -------- | ------------- | ---------------------------------------------------------- | ----------------- |
| Critical | `P0-critical` | App crashes, data loss, or core features completely broken | Same day          |
| High     | `P1-high`     | Key feature broken but workaround exists                   | Within 48 hours   |
| Medium   | `P2-medium`   | Minor feature not working as expected; no data loss        | Within 1 week     |
| Low      | `P3-low`      | Cosmetic issues, typos, minor layout inconsistencies       | Next sprint       |

---

### 5.5 Dependency Updates

Review and update project dependencies on a monthly basis:

```bash
# Check for outdated packages
npm outdated

# Update all packages to their latest compatible versions
npm update

# For major version upgrades, update individually and test thoroughly
npm install <package-name>@latest
```

After any dependency update:

1. Run `npm run lint` to ensure no new linting issues.
2. Run `npm run build` to confirm the build is not broken.
3. Manually verify all QA tests from Section 3.1.

---

End of Document — EngRush PROCEDURES v1.0.0
