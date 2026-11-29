# 🕵️ Detective Mystery Game

## Overview
This is a story-driven detective mystery game with **70 cases** of varying difficulty (Easy, Medium, Hard). Players can start a Quick set of up to 5 new cases, a Standard set of up to 10 new cases, or play all remaining cases in the campaign. Cases are not repeated after an accusation.

- Clues appear only once.  
- Suspects are unique to each case.  
- **Scoring system:**  
  - Correct accusation: Easy = 100, Medium = 200, Hard = 300 base points
  - Clue examined on a correct case: +20 points
  - Wrong accusation: −50 points
- **Next Case** button allows smooth progression.  
- Final scoreboard displays cumulative points and solved cases.  

---

## Features
- 70 detailed cases with richer backstories and interconnected clues
- Add or edit the English cases in `translations/cases-en.json`; no game-script changes are required
- Evidence locker and persistent evidence log
- Interactive suspects and clear case reports
- Difficulty-based and efficiency-based scoring
- Case-list filters for unplayed, correctly solved, and incorrectly solved cases
- Google Forms feedback dialog that opens the responder form in a new tab
- Detective ranks, solved-case progress, and local progress saving
- Collapsible sidebar navigation with previous and next case controls; Quick and Standard sets auto-collapse it after three seconds
- Share feedback and Fresh Start controls in the top bar, with compact touch-friendly mobile buttons
- Home navigation from active cases, case review, and session results
- Responsive desktop and mobile layout
- English/Hindi language selector with reviewed Hindi interface text in `translations/interface-hi.json` and case translations for all 70 files in `translations/cases-hi.json`
- Browser text-to-speech read-aloud control for the open case
- Quick and Standard sets select random, unplayed cases without repeats
- Fresh-start option clears score and case statuses; subsequent sets remain randomized

For local preview, serve this folder over HTTP (for example, with VS Code Live Server or `python3 -m http.server 8000`) and open `http://localhost:8000`. Opening `index.html` directly as a `file://` URL can prevent browsers from loading the case data and Hindi translation files.

---

## Installation / Hosting

### Local Hosting
1. Clone or download the repository.  
2. Keep the project folders in place:  
   - `index.html` and `game.js`  
   - `styles/style.css`  
   - `translations/cases-en.json`, `translations/cases-hi.json`, and `translations/interface-hi.json`  
   - `images/` and `share/`  
3. Open `index.html` in your web browser to start the game.  

### GitHub Pages Hosting
1. Create a GitHub repository and push all files.  
2. Go to repository **Settings → Pages**.  
3. Select **Branch**: `main` (or your default branch) and **root folder**.  
4. Save and wait for GitHub to provide the URL.  
5. Open the URL to play the game online.  

---

## How to Play
1. Choose a Quick set (up to 5 random cases), Standard set (up to 10 random cases), or Campaign (all remaining cases in random order).
2. Examine clues and compare their details with the story and suspects.
3. Make one accusation per case; after the choice, the case is closed and counts as attempted whether the accusation is right or wrong.
4. Review the case report and continue to the next case.
5. After the set, review the session analysis and score breakdown.
6. The report reveals the answer after your accusation. Cases with revealed answers are saved as attempted and won’t appear in a later set. Once all cases are attempted, the bureau will let you know when to check back for more.
7. Use the home icon to leave a set. If you leave a case before making an accusation, it remains unattempted and may appear in a later set; clues inspected in that visit reset. Making an accusation reveals the answer, counts the case as attempted whether right or wrong, and applies the normal score.

## Game Flow
```mermaid
flowchart TD
    A[Bureau home] --> B[Choose Quick, Standard, or Campaign]
    B --> C[Randomly select unattempted cases]
    C --> D[Read the case and inspect clues]
    D --> E[Review suspects and make one accusation]
    E --> F[Reveal answer and case report]
    F --> G[Apply score and mark case attempted]
    G --> H{More cases in this set?}
    H -->|Yes| D
    H -->|No| I[Show session results and update career score]
    I --> A
    D --> J[Choose Home before accusing]
    J --> K{Confirm leaving?}
    K -->|No| D
    K -->|Yes| L[Reset clue progress; leave case unattempted]
    L --> A
```

---

## Scoring Rules
- Correct Easy case: 100 base points
- Correct Medium case: 200 base points
- Correct Hard case: 300 base points
- Each clue examined adds 20 bonus points on top of the base points when the accusation is correct
- The case view previews base points and clue bonuses; the running set score updates after each accusation, while career score and rank update when the set ends
- Example: an Easy case with 3 examined clues earns 100 + (3 × 20) = 160 points
- Incorrect accusation: minus 50 points; career and set scores cannot fall below zero
- One accusation per case; clues can each be examined once; there is no timer
- Career score carries across sets and progress is saved locally

## Detective Ranks
Ranks are based on career score:
- Rookie: 0–499
- Field Agent: 500–1,499
- Detective: 1,500–2,999
- Senior Field Agent: 3,000–4,999
- Lead Detective: 5,000–7,999
- Senior Investigator: 8,000–11,999
- Master Detective: 12,000+

Use **Fresh start · zero score** in the sidebar to clear score and case progress. Your detective name is kept, and new sets continue to use random cases.

---

## Future Enhancements
- Add **timer per case** for speed-based scoring  
- Add additional cases for extended gameplay

---

## Play Online
URL: https://riyakkummarii.github.io/Detective_Game_Basic/
