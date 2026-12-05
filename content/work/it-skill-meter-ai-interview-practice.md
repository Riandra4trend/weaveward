---
title: "Practice the interview. Learn from the feedback."
slug: it-skill-meter-ai-interview-practice
project: "IT Skill Meter"
summary: "Role-specific interview practice with AI questions, spoken answers, scored feedback and learning roadmaps, built as a 2024 Compfest Letsgo123 team collaboration."
client: ""
industry: "Education & careers"
services: [ai-solutions, web-apps]
year: 2024
status: "Prototype"
stack: ["Next.js", "TypeScript", "FastAPI", "LangChain", "Ollama", "Llama 3.1", "Chroma", "Supabase", "Web Speech API", "MediaPipe", "Tailwind CSS", "Puppeteer"]
stackLayers:
  frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS", "NextUI", "React Icons", "Axios", "Web Speech API", "getUserMedia", "Canvas API", "Web Audio API"]
  backend: ["Python", "FastAPI", "Uvicorn", "Supabase Auth", "Node.js", "Puppeteer", "xmldom"]
  data: ["Supabase", "Chroma", "LangChain JSONLoader"]
  ai: ["Ollama", "Llama 3.1 8B", "mxbai-embed-large", "LangChain", "LangChain Hub", "MediaPipe Face Mesh", "OpenCV", "NumPy"]
  infrastructure: ["Gunicorn", "Netlify"]
designPalette:
  - name: "Coral red"
    hex: "#e6545f"
    role: "Start, sign-in, register and record buttons, score rings and the feedback icon"
  - name: "Blush"
    hex: "#ffcbcf"
    role: "Score ring track, at 10 percent opacity"
  - name: "Steel blue"
    hex: "#3e6990"
    role: "Blue end of the coral-to-blue logo dot"
  - name: "Sky wash"
    hex: "#dbeafe"
    role: "Left end of the page background gradient"
  - name: "Pink wash"
    hex: "#fce7f3"
    role: "Right end of the page background gradient"
  - name: "Ink"
    hex: "#000000"
    role: "Headings, navigation links and key text"
results: []
featured: false
order: 240
evidence: ["https://github.com/compfest-letsgo123/it-skill-meter", "https://github.com/compfest-letsgo123/rag-it-skill-meter", "https://github.com/compfest-letsgo123/webcrawler-it-skill-meter"]
cover: "/work/it-skill-meter-ai-interview-practice/interface-preview.png"
coverAlt: "IT Skill Meter results page in a browser window for a synthetic Backend practice interview: a level gauge reading Junior, a written overview of the answers, and the Evaluasi tab with coral score rings and Indonesian commentary for technical knowledge 72%, creativity 64%, communication 78% and problem solving 69%."
coverCaption: "Screen recreated from the team's code · Synthetic demo data."
sharingImage: "/work/it-skill-meter-ai-interview-practice/interface-preview.png"
---

## The challenge

An interview is a skill worth practising. IT Skill Meter gives job candidates, especially IT graduates in Indonesia, a realistic place to rehearse role-specific questions, answer out loud and review constructive feedback before a real hiring conversation.

IT Skill Meter is a 2024 Compfest team project by Letsgo123, with Riandra Diva Auzan credited alongside two teammates in the [public repositories](https://github.com/compfest-letsgo123/it-skill-meter).

## What the team built

A web app and a retrieval service, fed by a roadmap crawler, turn one practice interview into a level, five scores and a learning plan.

- **Role and skill catalogue.** Candidates pick a role or a skill from a searchable catalogue, then choose Indonesian or English and three to ten questions
- **Device check.** A camera preview, a microphone loopback test and a speaker test run before the interview starts
- **Spoken interview.** Each question can be played aloud or shown on screen, the browser transcribes the spoken answer, and the candidate can unlock the transcript to correct it before moving on
- **Adaptive questions.** Each next question comes from a self-hosted Llama 3.1 model through a retrieval chain over roadmap content, given the conversation so far and asked for a question it has not asked before
- **Scored evaluation.** After the last answer, the model returns a level from Intern to Lead, an overview and a 0 to 100 score with commentary for five dimensions: technical knowledge, creativity and innovation, communication, problem solving, and confidence and attitude
- **Feedback, roadmaps and history.** Evaluation, Roadmap and Feedback tabs show the scores, the roadmap.sh roadmap for the chosen role or skill, and skill-by-skill feedback with resource links. Every result is saved to the candidate's account to reopen later

## How it works

Three public team repositories split the work: the [Next.js web app](https://github.com/compfest-letsgo123/it-skill-meter), the [FastAPI retrieval service](https://github.com/compfest-letsgo123/rag-it-skill-meter) and the [roadmap crawler](https://github.com/compfest-letsgo123/webcrawler-it-skill-meter). The web app is [hosted on Netlify](https://cfletsgo123.netlify.app/).

### Choose and check

After signing in, the candidate picks a role or skill from the Supabase catalogue, the interview language and the number of questions, then tests the camera, microphone and speaker.

### Answer out loud

The virtual interviewer's question can be replayed with speech synthesis or printed on screen. The browser's speech recognition fills a Live Text box that the candidate can unlock and edit, and Next stays disabled while recording or editing.

### Ask the next question

The browser rebuilds the question-and-answer transcript and sends it with the role and language to a stateless /predict endpoint. FastAPI runs a LangChain chain that retrieves roadmap content from a Chroma index and asks Llama 3.1 8B, in Ollama's JSON mode, for the next question.

### Score and save

After the last answer, seven schema-guided calls return the level, the overview, the feedback and the five scores. The browser saves them as one Supabase row for the signed-in user and opens the results page.

## Engineering insights

The interview state lives in the browser, and a stateless Python service answers each turn. Every model reply comes back in Ollama's JSON mode, and the final evaluation is split into narrow schemas that keep each request small.

- **Seven small schemas instead of two broad ones.** After the last answer, the browser makes seven calls, each carrying its own JSON Schema: level and overview, feedback with resource links, and one per dimension with a fixed title and an integer score from 0 to 100. The commit history shows the team replacing two broad prompts with this split, which keeps each structured reply small for Llama 3.1 8B in Ollama's JSON mode at temperature 0
- **The browser owns the transcript.** The FastAPI service keeps no interview state: each /predict call carries the language, the role and a prompt rebuilt from the conversation so far. Any of the four Uvicorn workers that Gunicorn runs can therefore answer any turn
- **The glance count reaches one score only.** While a question is on screen, the browser posts a webcam frame every 2 seconds to a /detect_iris endpoint, where MediaPipe Face Mesh compares the iris centres with the eye corners and returns left, right or centre. Frames are decoded in memory and only the label comes back, and the count of sideways glances feeds the confidence-and-attitude prompt alone
- **The team's service never receives audio.** Questions play through the Web Speech API's speech synthesis in Indonesian or English, and answers are transcribed by the browser's speech recognition, so the service receives text only. A Show question toggle, added for deaf and hard-of-hearing users, prints each question on screen

## Design system

Pastel gradient with coral actions: a friendly, illustrated look built from Tailwind utilities, a few custom colour tokens and Poppins. White rounded cards sit on a pale blue-to-pink gradient, a soft look for candidates building confidence as they rehearse at a computer with a camera and microphone.

- **Colour.** A coral primary token marks the start, sign-in, register and record actions and draws the score rings on a blush track. A steel blue token completes the coral-to-blue logo dot, and black and Tailwind greys carry the text
- **Typography.** Poppins through next/font at weight 400 across the app, with Tailwind size and weight classes for headings up to text-6xl on the landing hero
- **Components.** Hand-built Tailwind components: white rounded cards with shadows, pill-shaped role and skill buttons, a three-tab results view and a sign-in prompt on the results history. NextUI circular progress rings draw the 0 to 100 scores, with React Icons and SVG artwork for the virtual interviewer, five level badges and the assessment icons
- **Accessibility.** Every spoken question can also be read on screen, the camera, microphone and speaker can be tested first, and the transcript can be corrected before it is sent

## Where this fits

For a grounded assistant or learning product of your own, explore our [AI solutions](/services/ai-solutions) and [web apps](/services/web-apps), or [start a conversation](/contact).
