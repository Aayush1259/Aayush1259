<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/header-dark.svg">
  <img alt="Aayush Modi. How do people decide whether to trust an AI answer? Human-computer interaction and human-centered AI." src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/header-light.svg" width="100%">
</picture>
</p>

I do research in **human-computer interaction (HCI)**. I study appropriate reliance: how people know when to accept an AI answer, and when to stop and check it.

I am an MS student in Computer Science and Systems at the University of Washington Tacoma, graduating in June 2027. **I am applying to PhD programs for Fall 2027.**

[Website](https://aayushmodi18.netlify.app) · [Email](mailto:aayush18@uw.edu) · [Google Scholar](https://scholar.google.com/citations?user=g2dmO8sAAAAJ&hl=en) · [ORCID](https://orcid.org/0009-0001-8948-7382) · [LinkedIn](https://linkedin.com/in/aayushmodi18)

**Jump to:** [Try it](#would-you-trust-this-answer) · [Research](#research) · [Projects](#projects) · [About me](#about-me)

---

## Would you trust this answer?

An AI system read a long patient record. You ask for the patient's dose of ramipril. It replies:

> **2.5 mg**

Choose one:

<details>
<summary><b>Yes, I would accept it</b></summary>
<br>

The system had found **nothing** in the record about the dose. It answered anyway. When it searched again, it found the dose written there: **5 mg**.

You had no way to know, because the answer did not say that anything was missing. Even the test's answer key said 2.5 mg, so the score counted it as correct.

</details>

<details>
<summary><b>No, I would check the record</b></summary>
<br>

Good call. The record said **5 mg**. The system had found nothing the first time and answered anyway. Even the test's answer key said 2.5 mg, so the score counted it as correct.

But nobody can check every answer. So how should a system tell you which ones to check?

</details>

This is a real case from a practice run of my own system, on a fictional patient. **A good score and a trustworthy answer are not the same thing. That gap is what I study.**

---

## Research

### Independent study: when the AI finds nothing

*With Prof. Wei Cai, Autumn 2026 · [Code and results](https://github.com/Aayush1259/tcss600)*

I built a system in which a small local model reads a long clinical record and takes notes. A cloud model writes the answer from those notes and never sees the record.

```mermaid
flowchart LR
    A["Local model<br/>reads the record"] -->|"finds a passage:<br/>sends notes"| B["Cloud model<br/>writes a fluent answer"]
    A -.->|"finds nothing:<br/>sends no notes"| B
    B --> C{"Does the person<br/>know to check?"}
```

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/results-dark.svg">
  <img alt="Right answers out of 91 questions that need the record. Cloud model reading the full record: 82. My system with a 27B model on a lab machine: 74. My system with a 4B model on a laptop: 48." src="https://raw.githubusercontent.com/Aayush1259/Aayush1259/main/assets/results-light.svg" width="100%">
</picture>
</p>

**What I learned:** the 4B system lost 34 questions that the cloud model got right. In 16 of them, the local model had found nothing at all, and the answer still read fluently.

<details>
<summary><b>How I tested it</b></summary>
<br>

- 200 questions about 20 fictional patients, from the LongHealth benchmark
- I wrote the rules down before grading, and logged every later change
- The cloud model could answer 109 questions with no record at all, so I made the other 91 my main test
- I found that the local software was silently cutting long prompts. I threw those runs out and added checks

</details>

<details>
<summary><b>All the numbers</b></summary>
<br>

| System | Basic setup | With every step reviewed | Compared with the cloud model |
|---|---|---|---|
| Cloud model, full record | 82 of 91 | | |
| 27B model on a lab machine | 74 of 91 | 75 of 91 | Inconclusive |
| 4B model on a laptop | 48 of 91 | 49 of 91 | Worse |

For the 4B system, 735 reviews across all 200 questions fixed 5 answers and broke 4. The reviewer could not see what the reader had skipped. The 27B results are exploratory.

</details>

### Master's thesis: showing people what is missing

*December 2026 to June 2027*

I am planning think-aloud sessions and interviews with 12 to 20 nursing students and family caregivers. I want to learn how people read a message that says the AI found no supporting evidence. There are no results yet.

### Publication

Vrajkumar Patel, **Aayush Modi**, Harsh Mistry, Abhishesh Mishra, Rocky Upadhyay, Apoorva Shah. [From Alt-text to Real Context: Revolutionizing Image Captioning Using the Potential of LLM](https://doi.org/10.32628/CSEIT25111238). IJSRCSEIT, 2025.

---

## Projects

| Project | What it does | Built with |
|---|---|---|
| [tcss600](https://github.com/Aayush1259/tcss600) | Tests whether a cloud model can supervise small local models on long clinical records | Python, Qwen, Gemini |
| [AltTextPro](https://github.com/Aayush1259/AltTextPro) | Describes images in layers for people who use screen readers. Code for the paper above | Python, Flask, Llama 3.2 Vision |
| [CareCircle AI](https://github.com/Aayush1259/CareCircle-AI) | Turns dense medical PDFs into tasks for family caregivers. [Try it](https://carecircle-ai.netlify.app/) | React, Node.js, GPT-4 |
| [Dynamic Load Balancer](https://github.com/Aayush1259/Dynamic-Load-Balancer) | Moves traffic away from servers that fail, using heartbeat checks | Python |

---

## About me

<details>
<summary><b>Education</b></summary>
<br>

- **MS, Computer Science and Systems**, University of Washington Tacoma. September 2025 to June 2027 (expected). GPA 3.73/4.0
- **B.Tech, Computer Science and Engineering**, KPGU, Vadodara, India. October 2021 to May 2025. GPA 8.92/10

</details>

<details>
<summary><b>Experience and service</b></summary>
<br>

- AI/ML Engineer Intern, MaMo TechnoLabs, January to April 2025
- Data Engineer Intern, Edunet Foundation, November 2024 to May 2025
- Student Center Coordinator, UW Tacoma, since July 2026
- Vice President, Indian Students Association, UW Tacoma, since June 2026
- Student Specialist, Library Makerspace, UW Tacoma, since May 2026

</details>

<details>
<summary><b>Tools I use</b></summary>
<br>

- **Languages:** Python, C, C++, JavaScript, SQL
- **AI and evaluation:** PyTorch, Hugging Face, Ollama, LangGraph, pre-registered tests, bootstrap confidence intervals
- **Systems:** FastAPI, Node.js, React, PostgreSQL, Docker, Google Cloud

</details>

<details>
<summary><b>Outside research</b></summary>
<br>

Chess, Indian vegetarian cooking and strength training.

</details>

---

**Do you study how people trust or check AI?** I would like to hear from you: [aayush18@uw.edu](mailto:aayush18@uw.edu)
