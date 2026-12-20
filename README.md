# ReactReady

ReactReady combines interactive lessons, a study library, live React and JavaScript challenges, output predictions and a mock interview simulator. It is independent of employers. None of the questions are represented as real Deloitte interview material.

## Learn in Telugu and rehearse in English

Open any of the 32 topics in **Learning path**. The **Telugu explanation** tab has a short video with AI narration, Telugu captions and four chapters. Select a chapter or a timestamp in **Telugu transcript & code** to replay a specific example. Set the speed to 0.75× to slow the narration. If an English API name sounds unfamiliar, check the spelling in the code. The player remembers your place while you switch tabs in the same session.

**Interview QA** includes 128 English questions with sample spoken answers. Each lesson covers a core concept, an example, a common pitfall and a senior follow-up. Choose **Study** to read them or **Rehearse** to answer aloud before revealing the sample. The app does not record your voice. Adapt project examples to your own work.

Use the previous and next lesson links to keep the current video or interview tab open. Direct links end in `#/l/use-state/telugu` or `#/l/use-state/interview` for the useState lesson. The standalone file includes the videos. The web version caches them during installation. Allow about 41 MB for the website files and wait for offline readiness before disconnecting.

The scripts, interviews and media are in [src/mentoring](src/mentoring). The narrated clips are for personal, noncommercial study. See the [voice and font credits](src/mentoring/CREDITS.md).

## Team of the Year

Tap the gold React crest on the dashboard to reveal your player card. The card shows your current level, XP, completed lessons, study streak and progress toward the next level. It uses the same learning history as My progress. Stadium lights and gold foil animate on the dashboard. Completing a level triggers a celebration. Settings → Reduce animations turns off those effects. ReactReady also respects the device’s reduced-motion preference.

The championship illustrations, icons and animations use original artwork and are bundled for offline use.

## Install on Android

The web build works under the GitHub Pages project path. The repository owner must enable Pages with **Deploy from a branch**, select the branch containing the built site and **/ (root)**, then save. Choose **main** for the separate public website repository or **gh-pages** for the existing source repository. The app is available only after GitHub reports a successful deployment. A private repository requires a GitHub plan that supports private-source Pages. The published app is normally public.

| Step | What to do in Chrome |
| --- | --- |
| 1 | Open the link shown under **Settings → Pages → Visit site**. Use a regular tab and keep the phone online. |
| 2 | Tap the profile icon in ReactReady. Under **Mobile and offline access**, wait for **Ready for offline practice**. |
| 3 | Tap **Install ReactReady** if offered. Alternatively, use Chrome’s **⋮ → Add to Home screen → Install**. |
| 4 | Confirm the installation. If Chrome only offers **Create shortcut**, that opens the site in Chrome. |
| 5 | Launch ReactReady from your home screen. After the first download, try opening a lesson in airplane mode. |

The browser caches the course and practice tools. External resources need internet. After an update, open the app online and close all ReactReady tabs before reopening. Export progress before clearing site data.

## Run the ZIP edition

Extract the ZIP and open ReactReady.html in a current desktop browser with JavaScript enabled. It contains the course, fonts, compiler, preview runtimes, exercises, questions and answers. No installation or local server is needed. External references need internet.

Use a full browser on a phone. File managers and some mobile browsers, especially iOS file previews, may block JavaScript, local storage or sandboxed previews. A hosted copy or the local network instructions below can help with those devices.

## A suggested study routine

1. Start with Learning path. Read the overview, inspect the diagram and change the example before taking the quiz. Use Challenge to test your own code and reveal a reference solution.
2. In Study library, use the roadmap and study plans. The interview rounds link each question set with its answers.
3. Pick a Code lab exercise. Switch between My code and Solution, select files, and use Run or Ctrl/Command+Enter. Live reruns your edits after a pause. For a JavaScript exercise, try different inputs in example.js.
4. In Predict output, write your prediction first. Reveal the demo, use its controls and compare the console with the explanation. These demos use the production React runtime and pause after a minute. Restart them as needed.
5. Visit Question bank for 205 rubric-based questions, or choose Full-stack Q&A for 275 prompts with sample spoken answers. Use the senior filter to practice architecture, performance and project trade-offs.
6. In Mock interview, choose the Senior loop preset and Senior level. Set a timer, answer in your own words, compare against the key points and export the transcript for review. Scoring is self-assessed. There is no grading service.

Use Ctrl/Command+K for search. Settings lets you change your display name and reduce motion. Training games include mixed quizzes, concept matching, flashcards and a challenge list.

## Progress and privacy

Progress, answers and code drafts are stored in this browser when storage is available. Moving the HTML file, changing browsers or using private mode can affect persistence. My progress includes a JSON backup and import for progress, bookmarks and drafts. An active simulator session stays in the current browser. There is no automatic device sync or migration from earlier ReactReady editions. Existing files and previous app data remain separate.

Only run code or import backups you trust. Practice code runs in restricted preview frames. Avoid infinite loops and private company data. No login, personal token or hosted feedback service is required.

## Run or edit the app in VS Code

Open the folder containing package.json, either the repository root or the source folder inside the ZIP. Use Node.js 24 LTS and run the following commands in a terminal. The first install needs internet.

    npm ci
    npm run dev

Open the address printed by Vite. To try it from a phone on the same trusted Wi-Fi, use the following command and open the Network address printed in the terminal. Keep the development server on a private network.

    npm run dev -- --host 0.0.0.0

Stop Vite with Ctrl+C. The following commands test the integration, build a web deployment, and generate a new standalone dist/ReactReady.html with dist/Notices.txt. Run them from the source folder in this order.

    npm test
    npm run build
    npm run build:local

Edit the React shell in src and content adapters in scripts. Restart Vite after editing vendor course data. Each upstream project has its own source, license and development instructions under vendor. The upstream snapshots and integration changes are documented in vendor/SOURCES.md.

## Exercise test suites

The Learning path challenge checker runs 162 checks in the browser. The Code lab includes live component previews, editable JavaScript examples, starter and solution files, requirements, and the original test source for the 57 practice-app exercises. The complete Vitest suites for these 57 run in Node. For your own attempt, download the edited exercise files using the arrow above the editor, then place them in the matching exercises folder shown on the Tests tab. Browser drafts do not change local source files.

From source, run the following to verify all reference solutions.

    cd vendor/React-interview-prep/practice-app
    npm ci
    npm run test:solutions -- --maxWorkers=3

Run one starter or edited exercise with the following command from that same practice-app folder.

    npm test -- exercises/react/01-counter

The original practice app also supports npm run dev. Its unfinished starters intentionally fail tests until implemented.

## Upstream credits and offline changes

The React challenge set is adapted from [Frontend Mini Challenges](https://github.com/sadanandpai/frontend-mini-challenges/tree/48b7dae8bae41e4c69b904c7793bb8a4f892f337), commit 48b7dae8bae41e4c69b904c7793bb8a4f892f337. Copyright © 2023 Sadanand Pai. The [MIT license](challenges/LICENSE) is included. Individual authors and source links are in the challenge views. The interview explanations, starter exercises, tests, and editor integration were added for ReactReady.

The following examples have offline adaptations.

- Typeahead (online) and Infinite Scroll simulate request delays with local user and chapter lists.
- Anuvadak uses an English, Hindi, Spanish, French and German phrase table for hello, thank you and water. Food Recipe uses three recipes. Emoji Picker and Drag-Drop use local data.
- External images were replaced with local graphics. Grid Lights and Word Connect use native controls. Other changes include compiled Sass, import and layout adjustments, timer cleanup, form fixes, and touch-friendly controls.

No upstream credentials or live services are needed. The **Original by** links require internet access. Interview picks reflect contributor tags and are independent of any particular employer.
