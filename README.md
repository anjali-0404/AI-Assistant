# ShadowAI

ShadowAI is a GenAI-powered system that detects, explains, and reduces unconscious human bias in human-written digital text.

## Features

- **Bias Detection**: Analyzes text for Gender, Tone, Cultural, Authority, and Socio-linguistic bias.
- **Explainability**: Provides clear, human-readable explanations for why a phrase is biased.
- **Rewrites**: Generates Neutral, Inclusive, and Professional alternative versions.
- **History**: Keeps track of all your past analyses.
- **Secure**: Uses Replit Auth for secure user management.

## Tech Stack

- **Frontend**: React, Tailwind CSS, shadcn/ui, Recharts, Framer Motion.
- **Backend**: Node.js, Express, Drizzle ORM, PostgreSQL.
- **AI**: OpenAI (GPT-5.1) via Replit AI Integrations.

## Setup

1. **Install Dependencies**: `npm install`
2. **Database Setup**: `npm run db:push`
3. **Start Server**: `npm run dev`

## Usage

1. Log in with your Replit account.
2. Navigate to the Dashboard.
3. Paste text into the analysis box (e.g., job descriptions, feedback, emails).
4. Click "Analyze Bias".
5. Review the Bias Score, detected issues, and suggested rewrites.
