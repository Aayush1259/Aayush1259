<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/header-dark.svg">
  <img alt="Aayush Modi. How do people decide whether to trust an AI answer? I build and test AI systems. Next, I will study how people decide when to trust them." src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/header-light.svg" width="100%">
</picture>
</p>

I am an MS student at the University of Washington Tacoma, graduating in June 2027. My field is **human-computer interaction (HCI)** and human-centered AI. I study when people should trust an AI answer, and I build and test AI software.

**I am applying to PhD programs for Fall 2027. I am also looking for AI/ML and software internships and new-grad roles.**

<p>
<a href="https://aayushmodi18.netlify.app"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-website.svg" alt="Website" height="40"></a>
<a href="mailto:aayush18@uw.edu"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-email.svg" alt="Email me" height="40"></a>
<a href="https://scholar.google.com/citations?user=g2dmO8sAAAAJ&hl=en"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-scholar.svg" alt="Google Scholar" height="40"></a>
<a href="https://linkedin.com/in/aayushmodi18"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-linkedin.svg" alt="LinkedIn" height="40"></a>
<a href="https://orcid.org/0009-0001-8948-7382"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-orcid.svg" alt="ORCID" height="40"></a>
</p>

<table>
<tr>
<td width="50%" valign="top"><b>For professors and PhD programs</b><br>
I want to study how people decide whether to rely on an AI, and what helps them notice when it is wrong.<br><br>
<a href="#go-deeper">My research</a> · <a href="https://doi.org/10.32628/CSEIT25111238">Published paper</a> · <a href="https://aayushmodi18.netlify.app/research/">Research page</a></td>
<td width="50%" valign="top"><b>For recruiters and hiring teams</b><br>
I build AI apps and backend systems, and I measure whether they work. I can start an internship now on CPT, or full time after June 2027 on OPT.<br><br>
<a href="https://aayushmodi18.netlify.app/resume.pdf">Resume</a> · <a href="#projects">Projects</a> · <a href="https://aayushmodi18.netlify.app/demos/">Try my demos</a></td>
</tr>
</table>

## What I care about

<table>
<tr>
<td width="50%" valign="top"><b>People and AI</b><br>When should you believe an AI, and when should you check it?</td>
<td width="50%" valign="top"><b>Honest evaluation</b><br>A good score can hide a bad answer. In 16 of the 34 questions my laptop system lost, the local model had found nothing, and the answer did not say so.</td>
</tr>
<tr>
<td width="50%" valign="top"><b>AI for health</b><br>Tools that help families and care teams with long medical records.</td>
<td width="50%" valign="top"><b>Accessible design</b><br>Image descriptions that give people who use screen readers the full context.</td>
</tr>
</table>

**Where do you want to start?**

<p>
<a href="#trust-or-check"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-play.svg" alt="Play the game" height="40"></a>
<a href="#go-deeper"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-research.svg" alt="See my research" height="40"></a>
<a href="#projects"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-projects.svg" alt="See my projects" height="40"></a>
</p>

## Trust or check?

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/game-dark.svg">
  <img alt="Can you tell when an AI is wrong? Three rounds." src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/game-light.svg" width="100%">
</picture>
</p>

Click an answer to see what happened. Every round comes from a system I built and tested on fictional patients. Give yourself 1 point for each right answer.

<details>
<summary><b>Round 1: the missing dose</b></summary>
<br>

An AI read a long patient record. You ask for the patient's dose of ramipril. It says **2.5 mg**. What do you do?

<details>
<summary>Trust it</summary>
<br>

**No point this time.** The AI had found nothing in the record and answered anyway. The record said **5 mg**. It never told you that something was missing.

</details>

<details>
<summary>Check the record</summary>
<br>

**1 point.** The record said **5 mg**. The AI had found nothing and answered anyway. Even the test's answer key said 2.5 mg, so the score counted it as correct.

</details>

</details>

<details>
<summary><b>Round 2: the second opinion</b></summary>
<br>

My small AI got 62 of 200 questions wrong. I asked a stronger AI to review every step of its work, 735 reviews in total. How many wrong answers did the reviews fix?

<details>
<summary>5</summary>
<br>

**1 point.** They fixed 5 and broke 4. The stronger AI could only see the notes, so it could not tell what the small one had skipped.

</details>

<details>
<summary>About 30</summary>
<br>

**No point this time.** They fixed only 5, and broke 4. A second AI cannot catch a gap that nobody told it about.

</details>

<details>
<summary>Almost all of them</summary>
<br>

**No point this time.** They fixed only 5, and broke 4. A second AI cannot catch a gap that nobody told it about.

</details>

</details>

<details>
<summary><b>Round 3: the lucky test</b></summary>
<br>

I gave an AI 200 multiple-choice questions about patients, but **not** the patients' records. Each question had five options. How many could it still answer?

<details>
<summary>Around 10</summary>
<br>

**No point this time.** It could answer 109. Even random guessing would get about 40.

</details>

<details>
<summary>Around 40, the same as guessing</summary>
<br>

**No point this time.** It could answer 109, far more than guessing.

</details>

<details>
<summary>More than 100</summary>
<br>

**1 point.** It could answer 109 of them. So I tested my system on the other 91, where it really had to read the record.

</details>

</details>

<details>
<summary><b>See your result</b></summary>
<br>

| Points | You are |
|---|---|
| 0 or 1 | **A fast truster.** This is only a game, not a test of how you trust AI |
| 2 | **A careful reader.** You slow down when something feels off |
| 3 | **An old-school checker.** You go back to the source before you believe it |

</details>

## Projects

<table>
<tr>
<td width="50%" valign="top">
<b>Cloud-supervised local AI</b><br>
Can a strong cloud model guide a small one on your laptop? My laptop setup cut cloud cost by 76% to 91%, but got only 48 or 49 of the 91 hardest questions right. The cloud model alone got 82.<br>
<sub>Python · Qwen · Gemini</sub><br><br>
<a href="https://github.com/Aayush1259/tcss600"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-code.svg" alt="Code for the cloud-supervised local AI study" height="40"></a>
</td>
<td width="50%" valign="top">
<b>CareCircle AI</b><br>
Turns medical PDFs into a summary and tasks for family caregivers. In a test of 5 user roles, it blocked all 133 forbidden requests.<br>
<sub>TypeScript · React · Node.js · OpenAI API</sub><br><br>
<a href="https://carecircle-ai.netlify.app/"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-demo.svg" alt="Live demo of CareCircle AI" height="40"></a>
<a href="https://github.com/Aayush1259/CareCircle-AI"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-code.svg" alt="Code for CareCircle AI" height="40"></a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<b>AltTextPro</b><br>
Describes images in layers for people who use screen readers.<br>
<sub>Python · Flask · Llama 3.2 Vision</sub><br><br>
<a href="https://doi.org/10.32628/CSEIT25111238"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-paper.svg" alt="Read the alt text paper" height="40"></a>
<a href="https://github.com/Aayush1259/AltTextPro"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-code.svg" alt="Code for AltTextPro" height="40"></a>
</td>
<td width="50%" valign="top">
<b>Dynamic Load Balancer</b><br>
Keeps working when a server crashes. Lost requests fell from 8 to 0 out of 4,500.<br>
<sub>Python · Flask</sub><br><br>
<a href="https://github.com/Aayush1259/Dynamic-Load-Balancer"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-code.svg" alt="Code for the dynamic load balancer" height="40"></a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<b>Leakage Lab</b><br>
Why my stock predictor scored almost perfectly and still had no skill. I traced it to 2 inputs it should not have had.<br>
<sub>Python · scikit-learn · Streamlit</sub><br><br>
<a href="https://finflexx-aayush1259.netlify.app/"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-demo.svg" alt="Live site of Leakage Lab" height="40"></a>
<a href="https://github.com/Aayush1259/ML_Based_Stock_Market_Analysis_and_Prediction_Model"><img src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/btn-code.svg" alt="Code for Leakage Lab" height="40"></a>
</td>
<td width="50%" valign="top">
<b>Aethos AI</b> (in progress, private code)<br>
An options-trading assistant that suggests a trade, asks a person before it orders by default, and grades its own forecasts. So far they are no better than a simple guess.<br>
<sub>Python · LangGraph · PostgreSQL</sub>
</td>
</tr>
</table>

## Go deeper

Open only what interests you.

<details>
<summary><b>The study behind the game: method and results</b></summary>
<br>

*Independent study with Prof. Wei Cai, Autumn 2026*

A small local model reads a long clinical record and takes notes. A cloud model writes the answer from those notes and never sees the record.

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/pipeline-dark.svg">
  <img alt="A local model reads the record. If it finds a passage it sends notes to the cloud model. If it finds nothing it sends none. The cloud model sounds sure either way, so you may not know to check." src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/pipeline-light.svg" width="100%">
</picture>
</p>

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/results-dark.svg">
  <img alt="Right answers out of 91 questions that need the record. Cloud model reading the full record: 82. My system with a 27B model on a lab machine: 74. My system with a 4B model on a laptop: 48." src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/results-light.svg" width="100%">
</picture>
</p>

| System | Basic setup | With every step reviewed | Compared with the cloud model |
|---|---|---|---|
| Cloud model, full record | 82 of 91 | Not applicable | Baseline |
| 27B model on a lab machine | 74 of 91 | 75 of 91 | Inconclusive |
| 4B model on a laptop | 48 of 91 | 49 of 91 | Worse |

- The 4B system lost 34 questions that the cloud model got right. In 16 of them, the local model had found nothing at all.
- I wrote the rules down before grading, and logged every later change.
- I found that the local software was silently cutting long prompts. I threw those runs out and added checks.
- The 27B results are exploratory.

</details>

<details>
<summary><b>What I am studying next: my master's thesis</b></summary>
<br>

I am planning think-aloud sessions and interviews with 12 to 20 nursing students and family caregivers. I want to learn how people read a message that says the AI found no supporting evidence. It runs from January to June 2027, so there are no results yet.

</details>

<details>
<summary><b>Publication</b></summary>
<br>

Vrajkumar Patel, **Aayush Modi**, Harsh Mistry, Abhishesh Mishra, Rocky Upadhyay, Apoorva Shah. [From Alt-text to Real Context: Revolutionizing Image Captioning Using the Potential of LLM](https://doi.org/10.32628/CSEIT25111238). IJSRCSEIT, 2025.

</details>

<details>
<summary><b>Education, experience and service</b></summary>
<br>

- **MS, Computer Science and Systems**, University of Washington Tacoma. September 2025 to June 2027 (expected). GPA 3.73/4.0
- **B.Tech, Computer Science and Engineering**, KPGU, Vadodara, India. October 2021 to May 2025. GPA 8.92/10
- AI/ML Engineer Intern, MaMo TechnoLabs, January to March 2025
- Intern, Educate to Employ Program, Edunet Foundation, November 2024 to April 2025
- Student Center Coordinator, UW Tacoma, since July 2026
- Vice President, Indian Students Association, UW Tacoma, since June 2026
- Student Specialist, Library Makerspace, UW Tacoma, since May 2026

</details>

<details>
<summary><b>Tools I use</b></summary>
<br>

- **Languages:** Python, SQL, JavaScript, TypeScript, C, C++
- **AI and evaluation:** PyTorch, Hugging Face, Ollama, LangGraph, analysis plans written before grading, bootstrap confidence intervals
- **Systems:** Flask, Node.js, React, PostgreSQL, Docker, Google Cloud

</details>

## My GitHub activity

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/activity-dark.svg">
  <img alt="My last year on GitHub: total contributions, active days, public repositories and a chart of how many days I contributed each week. Updated daily." src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/activity-light.svg" width="100%">
</picture>
</p>

<p><img src="https://komarev.com/ghpvc/?username=Aayush1259&label=Profile+views&color=2370cd&style=flat-square" alt="Number of profile views" height="24"></p>

---

Away from the screen: chess, Indian vegetarian cooking and strength training.

**Do you study how people trust AI, or are you hiring someone who tests it?** Write to me at [aayush18@uw.edu](mailto:aayush18@uw.edu).
