<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:18253d,100:3267d5&height=175&section=header&text=AI%20Ads%20Maker&fontSize=44&fontColor=ffffff&animation=fadeIn" alt="AI Ads Maker animated project banner" />

### Build a product advertisement through a guided AI-assisted workflow

[![React](https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-ESM-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-Proprietary-lightgrey)](#license)

[Source repository](https://github.com/sohailahmed-bsrh/ai-ads-maker) · [Portfolio](https://sohail.devsil.com) · [LinkedIn](https://www.linkedin.com/in/sohail-ahmed-devsil/)

</div>

AI Ads Maker is a full-stack application for turning product information into an advertisement. Its React interface guides a user through image upload, script review, voice generation, subtitle creation, and final video assembly. The Express API exposes separate endpoints for each stage.

> **Project status:** The application is designed to use external AI and media services. A public demo needs a configured backend, provider credentials, persistent media storage, and a deployment target. This repository does not claim a public production deployment.

## Workflow

1. Upload a product image and provide its description.
2. Generate or revise a marketing script and approve it.
3. Generate a voice track and approve it.
4. Create subtitles and assemble the final video.
5. Preview and download the resulting media.

## Architecture

```mermaid
flowchart LR
  U[React + Vite client] -->|HTTP /api| A[Express API]
  A --> UP[Upload]
  A --> SC[Script]
  A --> VO[Voice]
  A --> SU[Subtitles]
  A --> VI[Video assembly]
  SC -. provider credentials .-> AI[Configured AI services]
  VO -. provider credentials .-> AI
  VI --> FF[FFmpeg]
```

### Stack

- **Frontend:** React 18, Vite
- **Backend:** Node.js, Express, Multer
- **Media:** FFmpeg and FFprobe
- **AI:** Google GenAI SDK (configured through backend environment variables)
- **API areas:** `/api/upload`, `/api/script`, `/api/voice`, `/api/subtitle`, `/api/video`

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

### 1. Configure the backend

Create `backend/.env` and add the provider key required by the feature you want to use. Keep credentials out of Git and never put provider keys in frontend variables.

```dotenv
PORT=3000
GEMINI_API_KEY=your_key_here
```

Some voice or video operations may need additional provider configuration. Check the relevant backend service before enabling those features.

### 2. Start the API

```bash
cd backend
npm install
npm start
```

The health endpoint is `GET http://localhost:3000/api/health`.

### 3. Start the frontend

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend uses `/api` requests. Configure a development proxy in Vite or serve the frontend and API behind the same origin before using API-backed features.

## Repository layout

```text
backend/       Express API, routes, services, media utilities
frontend/      React and Vite interface
README.md      Project overview and setup guide
.gitignore     Local dependencies, secrets, and generated files
```

## Deployment notes

Deploy the frontend and API with a same-origin `/api` route or add an explicit, restricted CORS policy and configure the frontend API base URL. Use managed secrets for provider credentials, persistent object storage for uploaded/generated media, request limits, and a job queue for long-running video work. FFmpeg availability and provider quotas must be confirmed in the chosen hosting environment.

## Author

<div align="center">
  <img src="https://avatars.githubusercontent.com/u/359389843?v=4" width="120" alt="Sohail Ahmed's GitHub avatar" />
  <br />
  <strong>Sohail Ahmed</strong><br />
  AI Engineer · Data Scientist · Full-Stack AI Developer<br />
  Mansehra, KPK, Pakistan
  <br /><br />
  <a href="mailto:sohail.bsrh@gmail.com">sohail.bsrh@gmail.com</a> ·
  <a href="https://sohail.devsil.com">Portfolio</a> ·
  <a href="https://github.com/sohailahmed-bsrh">GitHub</a> ·
  <a href="https://www.linkedin.com/in/sohail-ahmed-devsil/">LinkedIn</a> ·
  <a href="https://www.kaggle.com/sohail2411126">Kaggle</a>
</div>

## License

No license file is currently included. All rights are reserved unless the repository owner adds a license granting reuse rights.
