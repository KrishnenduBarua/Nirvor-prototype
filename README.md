<div align="center">

<img src="./public/nirvor-logo.webp" alt="Nirvor Logo" width="450"/>

### Turning Everyday Financial Behavior into Financial Trust

An AI-powered trust layer designed to make financially active
individuals financially visible.

**Developed by Team AIRA**

**AETHERMIND 2026 — The National Innovation Challenge**

BRAC University Computer Club

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Explainable AI](https://img.shields.io/badge/Explainable_AI-412991?style=for-the-badge)
![FinTech](https://img.shields.io/badge/FinTech-00875A?style=for-the-badge)
![SDG 8](https://img.shields.io/badge/UN_SDG_8-Target_8.10-A21942?style=for-the-badge)

<br/>

[![Live Prototype](https://img.shields.io/badge/Live_Prototype-2563EB?style=for-the-badge&logo=vercel&logoColor=white)](https://nirvorprototype.vercel.app/)
[![Pitch Deck](https://img.shields.io/badge/Pitch_Deck-EA4335?style=for-the-badge&logo=googleslides&logoColor=white)]([https://drive.google.com/file/d/1ruhGYiMqpOQcpjG9oahGYDSDhtGURlow/view?usp=sharing](https://drive.google.com/file/d/1menXED9sJ-2YzYWKYpnajbWx3eW_vis9/view?usp=sharing))

<sub>

[Overview](#overview) ·
[The Problem](#the-problem) ·
[Our Solution](#our-solution) ·
[Key Features](#key-features) ·
[Architecture](#proposed-system-architecture) ·
[SDG Alignment](#sustainable-development-goal-alignment) ·
[Business Model](#business-model) ·
[Run Locally](#run-locally) ·
[Team](#team-aira)

</sub>

</div>

---

## Overview

**Nirvor (নির্ভর)** is an AI-powered alternative credit assessment
platform designed to bridge the gap between everyday financial
behavior and access to formal credit in Bangladesh.

Nirvor analyzes Mobile Financial Services (MFS) transaction
patterns, income stability, savings habits, and payment behavior
to generate explainable financial trust profiles for individuals
without traditional credit histories.

By transforming everyday financial activities into meaningful
financial insights, Nirvor aims to support more transparent,
informed, and inclusive lending decisions.

---

## The Problem

### Financially Active ≠ Financially Visible

Millions of people regularly earn, save, make payments, and
manage expenses through digital financial services, yet remain
invisible to traditional credit assessment systems.

Conventional credit systems often depend on formal banking
records, salary certificates, and established credit histories.

This creates three major challenges:

| Challenge | Description |
|---|---|
| Invisible Financial Behavior | Income, savings, and payment habits remain unrecognized. |
| Missing Financial Identity | Everyday digital transactions do not automatically create a recognized credit history. |
| Limited Credit Access | Individuals without traditional credit histories face barriers to formal lending. |

As highlighted in our pitch deck:

- **70M+** estimated credit-invisible individuals.
- **239M+** Mobile Financial Services accounts.

The challenge is not simply missing data. It is transforming
existing financial data into measurable trust.

---

## Our Solution

Nirvor introduces an **AI-powered financial trust layer** that
transforms everyday financial behavior into visible and
explainable financial trust.

| Traditional Credit Assessment | Nirvor |
|---|---|
| Depends on traditional credit history | Uses alternative financial data |
| Relies on formal financial records | Analyzes everyday financial behavior |
| May overlook informal income | Identifies meaningful income patterns |
| Limited visibility for first-time borrowers | Creates alternative financial trust profiles |
| Potentially opaque assessments | Provides explainable financial insights |

Nirvor is built around four core principles:

- **Alternative Data:** Uses everyday digital financial behavior.
- **Behavioral Intelligence:** Identifies meaningful financial patterns.
- **Explainable AI:** Provides understandable reasons behind assessments.
- **Financial Identity:** Makes previously invisible financial behavior visible.

---

## Key Features

### Alternative Credit Assessment

Evaluates financial behavior beyond traditional banking records
using alternative financial indicators.

### AI-Powered Behavioral Analysis

Identifies meaningful patterns in income, savings, payments,
and transaction activities.

### Explainable AI

Provides clear explanations behind financial trust assessments
rather than presenting an unexplained credit score.

### Financial Trust Profile

Transforms behavioral indicators into a structured financial
profile that supports informed lending decisions.

### Borrower Dashboard

Presents financial trust information and financial guidance
through an accessible user interface.

### Lender Dashboard

Provides financial insights, trust-score analysis, and
decision-support information for lenders.

### AI Lender Assistant

Designed to explain financial trust assessments in plain
language and assist lenders in understanding financial behavior.

### Score Anchoring

A proposed tamper-evident mechanism for maintaining
verifiable financial trust records.

### Admin Dashboard

Supports administrative oversight and platform management.

---

## How Nirvor Works

Nirvor transforms everyday financial transactions into
actionable financial intelligence through three stages:

```mermaid
flowchart TD
    A["MFS Transactions"] --> B["Behavioral Feature Extraction"]
    B --> C["AI-Powered Analysis"]
    C --> D["Financial Trust Profile"]
    D --> E["Explainable Insights"]
    E --> F["Informed Lending Decisions"]

    style A fill:#E0F2FE,stroke:#0284C7,color:#0F172A
    style B fill:#E0F2FE,stroke:#0284C7,color:#0F172A
    style C fill:#F3E8FF,stroke:#9333EA,color:#0F172A
    style D fill:#CCFBF1,stroke:#0D9488,color:#0F172A
    style E fill:#DCFCE7,stroke:#16A34A,color:#0F172A
    style F fill:#D1FAE5,stroke:#059669,color:#0F172A
```

| Stage | Function |
|---|---|
| Stage 1 — Extract | Extract meaningful behavioral signals from financial transactions. |
| Stage 2 — Understand | Analyze financial behavior through AI and explainable assessment techniques. |
| Stage 3 — Enable | Generate actionable trust profiles that support lending decisions. |

### Financial Behavioral Indicators

| Indicator | Description |
|---|---|
| Income Pattern | Stability and regularity of income |
| Saving Habits | Consistency and growth of savings |
| Payment Behavior | Regularity of payments and financial discipline |
| Transaction Patterns | Frequency and consistency of financial activity |

Every transaction leaves a financial footprint waiting to be understood.

---

## Proposed System Architecture

```mermaid
flowchart TD
    A["MFS Transaction Data"] --> B["Secure Backend API"]
    B <--> C[("Database")]
    B --> D["AI Scoring Engine"]
    D --> E["Explainability Layer"]
    E --> F["Financial Trust Profile"]

    F --> G["Borrower Dashboard"]
    F --> H["Lender Dashboard"]
    F --> I["Score Anchoring"]

    H <--> J["AI Lender Assistant"]
    B --> K["Admin Dashboard"]

    style A fill:#E0F2FE,stroke:#0284C7,color:#0F172A
    style B fill:#DBEAFE,stroke:#2563EB,color:#0F172A
    style C fill:#F1F5F9,stroke:#64748B,color:#0F172A
    style D fill:#F3E8FF,stroke:#9333EA,color:#0F172A
    style E fill:#F3E8FF,stroke:#9333EA,color:#0F172A
    style F fill:#CCFBF1,stroke:#0D9488,color:#0F172A
    style G fill:#DCFCE7,stroke:#16A34A,color:#0F172A
    style H fill:#DCFCE7,stroke:#16A34A,color:#0F172A
    style I fill:#FEF3C7,stroke:#D97706,color:#0F172A
    style J fill:#EDE9FE,stroke:#7C3AED,color:#0F172A
    style K fill:#F1F5F9,stroke:#64748B,color:#0F172A
```

The proposed architecture separates financial data processing,
AI-based scoring, explainability, and user-facing experiences.

Every trust score is intended to come with understandable
reasons rather than functioning as a black box.

---

## Who Nirvor Serves

### Individuals

| Target Users | Purpose |
|---|---|
| Credit-Invisible Individuals | Establish an alternative financial identity. |
| Small Business Owners | Improve access to financial opportunities. |
| First-Time Borrowers | Enter the formal credit ecosystem. |
| University Students | Demonstrate financial behavior without established credit histories. |

### Financial Institutions

| Institution | Potential Benefit |
|---|---|
| Banks | More informed financial risk assessment. |
| Microfinance Institutions | Greater visibility into underserved borrowers. |
| MFS Providers | Unlock meaningful insights from transaction behavior. |
| Digital Lenders | Support more efficient and informed lending decisions. |

Nirvor bridges the gap between financial behavior and
financial opportunity.

---

## Sustainable Development Goal Alignment

<div align="center">

![SDG 8](https://img.shields.io/badge/SDG_8-Decent_Work_and_Economic_Growth-A21942?style=for-the-badge)

### Target 8.10 — Financial Services Access for All

</div>

Nirvor aligns with the United Nations Sustainable Development
Goal 8, specifically Target 8.10, which focuses on expanding
access to banking, insurance, and financial services.

| Key Pillar | Expected Impact |
|---|---|
| **Visible Financial Identity** | Helps credit-invisible individuals access formal lending opportunities. |
| **Stronger Lenders** | Helps banks and MFIs assess risk better and serve more people. |
| **Fair and Explainable** | Provides clear reasons behind credit assessments to build trust. |

**Nirvor expands financial access for people the system cannot see.**

---

## Business Model

Nirvor proposes a usage-based financial intelligence model
designed to encourage adoption while supporting sustainable growth.

<table>
<tr>
<td width="33%" valign="top">

### Free Access

**Basic Trust Scoring**

- Initial trust-score checks
- NGO and MFI onboarding
- Accessible entry-level services

Builds lender adoption.

</td>
<td width="33%" valign="top">

### Token-Based Services

**Pay for Intelligence**

- AI lender assistant
- Explainable score analysis
- Seasonal income analysis
- Bulk applicant checks

Generates recurring revenue.

</td>
<td width="33%" valign="top">

### Partnerships

**Scale Through Ecosystems**

- NGO and MFI partnerships
- Local lenders
- MFS collaborations

Expands institutional reach.

</td>
</tr>
</table>

**Affordable entry. Scalable intelligence. Sustainable growth.**

---

## Go-to-Market Strategy

Nirvor follows the **SCALE** framework to build adoption
through financial ecosystems.

| Stage | Strategy | Description |
|---|---|---|
| **S** | Strategic Partnerships | Collaborate with NGOs, MFIs, and lenders. |
| **C** | Community-Based Pilots | Conduct real-world testing and validation. |
| **A** | Access Through APIs | Enable MFS and fintech integration. |
| **L** | Lending Network Expansion | Reach more financial institutions. |
| **E** | Ecosystem Scaling | Establish sustainable long-term growth. |

---

## Future Roadmap

```mermaid
flowchart LR
    A["Phase 1: Pilot"] --> B["Phase 2: Integrate"]
    B --> C["Phase 3: Scale"]

    style A fill:#DBEAFE,stroke:#2563EB,color:#0F172A
    style B fill:#F3E8FF,stroke:#9333EA,color:#0F172A
    style C fill:#DCFCE7,stroke:#16A34A,color:#0F172A
```

### Phase 1 — Pilot

- Conduct community pilots with NGOs and MFIs.
- Validate financial trust scores with real lenders.
- Introduce free basic trust scoring.

### Phase 2 — Integrate

- Develop APIs for MFS and fintech integration.
- Introduce token-based financial intelligence services.
- Expand seasonal income analysis capabilities.

### Phase 3 — Scale

- Expand the lending network.
- Establish partnerships with banks and MFS providers.
- Extend financial intelligence services to more institutions.

**Start small. Prove trust. Scale through partners.**

---

## Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | User interface and application components |
| Vite | Development environment and build system |
| Tailwind CSS | Responsive styling and interface design |
| JavaScript | Frontend application logic |
| Vercel | Frontend hosting and deployment |

### Proposed Intelligence and Backend Layer

| Component | Purpose |
|---|---|
| Backend API | Secure data processing and service integration |
| Database | Financial profiles and application data |
| Machine Learning | Financial behavioral analysis and trust scoring |
| Explainable AI | Interpretable financial risk assessments |
| AI Lender Assistant | Conversational financial decision support |
| Score Anchoring | Tamper-evident financial trust records |

---

## Live Prototype

The interactive prototype demonstrates Nirvor's borrower,
lender, and admin experiences.

<div align="center">

[![Launch Nirvor](https://img.shields.io/badge/Launch_Nirvor_Prototype-00875A?style=for-the-badge&logo=vercel&logoColor=white)](https://nirvorprototype.vercel.app/)

</div>

The presentation prototype uses illustrative sample data and
operates independently of the live backend.

---

## Run Locally

Make sure Node.js and npm are installed on your system.

### 1. Clone the Repository

```bash
git clone https://github.com/KrishnenduBarua/Nirvor-prototype.git
```

### 2. Navigate to the Project Directory

```bash
cd Nirvor-prototype
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local development URL displayed in your terminal.

---

## Application Routes

| Route | Description |
|---|---|
| `/` | Public landing page |
| `/prototype` | Interactive, backend-free presentation demo |
| `/app` | Live application requiring the Nirvor API |

The prototype uses illustrative sample data and keeps its
actions within the current page. It does not require a
live backend connection.

---

## Deploy to Vercel

Import this repository into Vercel with the project root
set to the repository root.

Use the following deployment configuration:

| Configuration | Value |
|---|---|
| Framework Preset | Vite |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

To generate a production build locally:

```bash
npm run build
```

The included `vercel.json` rewrites application routes,
such as `/prototype`, to the application entry point.

---

## Project Structure

```text
Nirvor-prototype/
│
├── public/
│   └── nirvor-logo.webp
│
├── src/
│
├── .gitignore
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

---

## Project Resources

| Resource | Link |
|---|---|
| Live Prototype | [Explore Nirvor](https://nirvorprototype.vercel.app/) |
| Pitch Deck | [View Presentation]([https://drive.google.com/file/d/1ruhGYiMqpOQcpjG9oahGYDSDhtGURlow/view?usp=sharing](https://drive.google.com/file/d/1menXED9sJ-2YzYWKYpnajbWx3eW_vis9/view?usp=sharing)) |
| Source Code | [GitHub Repository](https://github.com/KrishnenduBarua/Nirvor-prototype) |

---

## Project Status and Limitations

Nirvor is currently a proof-of-concept platform demonstrating
the potential of alternative financial data, behavioral
intelligence, and explainable AI for financial inclusion.

- The presentation prototype uses illustrative sample data.
- Real-world financial data validation is required before
  production credit assessment.
- MFS integration requires appropriate data-access agreements.
- Production deployment requires security assessments,
  privacy safeguards, and regulatory compliance.
- Proposed backend and AI capabilities require production
  integration and validation.
- Nirvor is designed to support human lending decisions,
  not automatically approve or reject loan applications.

---

## Team AIRA

Developed for **AETHERMIND 2026 — The National Innovation Challenge**.

| Team Members |
|---|
| Mahashweta Manjari Barua |
| Dipannita Paul Orni |
| Krishnendu Barua |
| Jannatul Ferdaus Chowa |

---

## Our Vision

To build a more inclusive financial ecosystem where
creditworthiness is assessed through meaningful financial
behavior rather than the availability of traditional
banking records alone.

| Without Nirvor | With Nirvor |
|---|---|
| No traditional credit history | Explainable financial trust profile |
| Limited financial access | Greater opportunities for financial access |
| Hidden financial potential | Visible financial behavior |
| Limited borrower insights | More informed lending decisions |

---

<div align="center">

<img src="./public/nirvor-logo.webp" alt="Nirvor" width="180"/>

### Financially Active. Financially Visible. Financially Included.

**From invisible financial behavior to trusted opportunities.**

Developed by **Team AIRA**

**AETHERMIND 2026**

</div>
