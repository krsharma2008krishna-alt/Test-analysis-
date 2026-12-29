JEE TEST ANALYSIS PRO — VERSION 5.1 (AI COACH)

FILES
- index.html: app interface and browser-side logic
- manifest.json: installable PWA metadata
- sw.js: offline cache service worker (API calls are not cached)
- api/coach.js: secure Vercel serverless endpoint for OpenAI Responses API
- package.json: enables ES modules for the Vercel function

FEATURES
- Dashboard, Tests, Add Test, Analytics, AI Coach, Chapters, My Preparation, Test Syllabus, Reports & Backup, Settings.
- Exactly 75 question cells: Physics 1–25, Chemistry 26–50, Mathematics 51–75.
- Each question cycles through Correct, Incorrect, Skipped, and Not marked.
- Subject-wise time, test-level chapter coverage, score/accuracy trends.
- AI Coach: full mock analysis, subject prioritisation, time review, study-plan suggestions and chat.
- Local browser storage, JSON backup/restore, CSV export, print/PDF, responsive PWA.

IMPORTANT: HOSTING FOR AI
GitHub Pages can host the static app, but it cannot run the /api/coach.js serverless backend. To use the REAL AI features, connect this repository to Vercel and deploy it there. You can still keep the code in GitHub.

VERCEL SETUP
1. Push/upload the complete extracted project folder to a GitHub repository (not the ZIP file). Keep index.html, manifest.json, sw.js, package.json and the api folder in the repository root.
2. Import that GitHub repository into Vercel and deploy with the default settings.
3. In Vercel Project → Settings → Environment Variables, add:
   OPENAI_API_KEY = your private OpenAI API key
   OPENAI_MODEL = gpt-6.3-astra (optional; defaults to this model)
4. Save the variables and redeploy. Never put the API key in index.html, GitHub, or any browser-side setting.
5. Open the Vercel deployment URL. The AI Coach tab should now be able to call /api/coach.

BILLING & PRIVACY
- OpenAI API usage is billed separately from a ChatGPT subscription and may incur charges. Have a parent/guardian manage the API account, key and billing. Check usage limits before enabling it.
- When you request AI analysis/chat, the app sends the saved test summaries, question outcomes by subject, test-level chapter selections, preparation checklist and your prompt to the configured AI service. Do not enter private personal information.
- The API key stays on the Vercel server and is never embedded in the website code.
- The endpoint has basic input-size limits but no user authentication or robust per-user rate limiting. Keep the deployment private or add access protection before sharing the URL publicly.

ANALYSIS LIMITATIONS
- Question outcomes are stored by subject only, not by chapter or question text.
- Chapters are selected at test level. AI can discuss chapter coverage across tests but cannot infer which specific question belongs to a chapter.
- The AI must distinguish measured results from possible explanations; it cannot know why a mistake happened unless you record that reason.

SCORING & DATA
- Default marking is +4/-1; change it in Settings if required.
- Test and preparation data remain in this browser's local storage. Hosting does not automatically sync data between devices. Export JSON backups regularly.
- This version keeps the existing v5 storage key so existing v5 records in the same browser remain available.
