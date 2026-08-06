# IntervAI

Personalized interview prep powered by AI. Paste your resume and a job description — get a tailored prep kit with questions, assessments, and answer angles in seconds.

## Features

- Personalized questions based on your resume + the specific job posting
- Questions grouped by category: Technical, Behavioral, Role-Specific
- What the interviewer is assessing + how to angle your answer
- Copy all questions to clipboard
- Results persist through page refresh
- Rate limited and secure — your data is never stored

## Tech Stack

- [Next.js 16](https://nextjs.org/) — App Router, server-side API routes
- [Groq API](https://console.groq.com/) — Llama 3.3 70B for AI inference
- [Tailwind CSS v4](https://tailwindcss.com/) — utility-first styling
- Deployed on [Vercel](https://vercel.com/)

## Screenshots

### Home Screen
![IntervAI Input Screen](public/screenshots/InterAI-home.png)


### Input Screen
![IntervAI Input Screen](public/screenshots/InterAI-Input.png)

### Results Screen
![IntervAI Results Screen](public/screenshots/IntervAI-output.png)

## Getting Started

### 1. Clone the repo

\`\`\`bash
git clone https://github.com/YOUR_USERNAME/intervai.git
cd intervai
\`\`\`

### 2. Install dependencies

\`\`\`bash
npm install
\`\`\`

### 3. Set up environment variables

\`\`\`bash
cp .env.example .env.local
\`\`\`

Open `.env.local` and add your Groq API key. Get one free at [console.groq.com](https://console.groq.com).

### 4. Run the dev server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000).

## Security

- API key is server-side only — never exposed to the browser
- Rate limited to 5 requests per IP per minute
- Input capped at 8,000 characters per field
- No data is stored — each request is stateless

## License

MIT