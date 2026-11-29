# AI Ads Maker: Multimodal Generative Advertising Pipeline

[![Python 3.10+](https://img.shields.io/badge/Backend-FastAPI%20%7C%20Python-blue?style=flat-square&logo=python)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/Frontend-React%20%2B%20Tailwind-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Google Gemini API](https://img.shields.io/badge/AI-Google%20Gemini%20Vision-4285F4?style=flat-square&logo=google)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald?style=flat-square)](LICENSE)

An automated generative marketing pipeline converting raw product photography and brand guidelines into high-converting advertising copy, visual creatives, and multi-channel campaign assets using Google Gemini multimodal vision models.

---

## Architectural Pipeline

```mermaid
flowchart LR
    A[Product Image Upload] --> B[Visual Feature Extraction & Tagging]
    B --> C[Google Gemini Multimodal Vision API]
    D[Brand Guidelines & Target Audience] --> C
    C --> E[Copy Synthesis: Headline, Hook, Body, CTA]
    C --> F[Ad Variation Engine: Instagram, LinkedIn, Google Ads]
    E & F --> G[Interactive React Review & Export Canvas]
```

---

## Verified Interface Screenshots

<div align="center">
  <table>
    <tr>
      <td width="50%" align="center">
        <img src="frontend/screenshots/1.jpg" alt="Campaign Builder" width="100%"/>
        <br/><em>Campaign Creation & Brand Configuration</em>
      </td>
      <td width="50%" align="center">
        <img src="frontend/screenshots/2.jpg" alt="Creative Ingestion" width="100%"/>
        <br/><em>Product Asset Ingestion & Analysis</em>
      </td>
    </tr>
    <tr>
      <td width="50%" align="center">
        <img src="frontend/screenshots/3.jpg" alt="Copy Generation" width="100%"/>
        <br/><em>Automated Copy Generation & Persona Adaptation</em>
      </td>
      <td width="50%" align="center">
        <img src="frontend/screenshots/4.jpg" alt="Multi-Platform Formatting" width="100%"/>
        <br/><em>Multi-Platform Creative Formatting</em>
      </td>
    </tr>
    <tr>
      <td width="50%" align="center">
        <img src="frontend/screenshots/5.jpg" alt="Ad Preview Canvas" width="100%"/>
        <br/><em>Live Visual Ad Canvas Preview</em>
      </td>
      <td width="50%" align="center">
        <img src="frontend/screenshots/6.jpg" alt="Performance Optimization" width="100%"/>
        <br/><em>Copy Performance & Click-Through Optimization</em>
      </td>
    </tr>
  </table>
</div>

---

## Production Capabilities

- **Multimodal Visual Understanding**: Extracts product dimensions, color palette, lighting mood, and contextual cues directly from uploaded photos.
- **Audience Persona Targeting**: Formulates copy tailored for distinct demographics (B2B executives, Gen Z shoppers, fitness enthusiasts).
- **Multi-Platform Aspect Presets**: Outputs responsive formats for Instagram Story (9:16), Feed Post (1:1), Landscape Banner (16:9), and LinkedIn Sponsored Content.
- **A/B Variation Matrix**: Concurrently synthesizes multiple creative angles (Pain Point, Feature Focus, Social Proof, Urgency).

---

## Local Setup & Reproduction

```bash
# Clone the repository
git clone https://github.com/sohailahmed-bsrh/ai-ads-maker.git
cd ai-ads-maker

# Configure environment variables
cp .env.example .env
# Add your GEMINI_API_KEY in .env

# Backend setup
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# Frontend setup (in a separate terminal)
cd ../frontend
npm install
npm run dev
```
---

## Author & Engineering Profile

<div align="center">
  <img src="https://avatars.githubusercontent.com/u/359389843?v=4" width="115" height="115" style="border-radius: 50%; border: 3px solid #4338CA;" alt="Sohail Ahmed"/>
  <br/>
  <h3>Sohail Ahmed</h3>
  <p><strong>AI Engineer | Machine Learning Specialist | Full-Stack AI Developer</strong></p>
  <p>Specialized in predictive analytics, deep neural pipelines, enterprise software, and scalable machine learning systems.</p>

  <p>
    <a href="https://github.com/sohailahmed-bsrh" target="_blank">
      <img src="https://img.shields.io/badge/GitHub-sohailahmed--bsrh-181717?style=flat-square&logo=github" alt="GitHub"/>
    </a>
    <a href="https://sohailahmed-bsrh.github.io/myportfolio/" target="_blank">
      <img src="https://img.shields.io/badge/Portfolio-Live%20Website-0284C7?style=flat-square&logo=google-chrome&logoColor=white" alt="Portfolio"/>
    </a>
    <a href="https://wa.me/923295619719" target="_blank">
      <img src="https://img.shields.io/badge/WhatsApp-%2B92%20329%205619719-25D366?style=flat-square&logo=whatsapp" alt="WhatsApp"/>
    </a>
    <a href="mailto:bsrh.tech@gmail.com">
      <img src="https://img.shields.io/badge/Email-bsrh.tech%40gmail.com-EA4335?style=flat-square&logo=gmail" alt="Email"/>
    </a>
  </p>

  <p>
    <em>Open for collaborative engineering, advanced ML/DL initiatives, and technical leadership roles worldwide.</em>
  </p>
</div>

---

### License
This repository is licensed under the [MIT License](LICENSE) - free for academic, enterprise benchmarking, and commercial deployment.
