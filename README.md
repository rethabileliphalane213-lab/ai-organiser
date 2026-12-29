# Reter Bot - AI Organiser (Frontend)

Reter Bot is an AI-powered organiser that helps users turn unstructured notes into organised summaries and actionable tasks.

This repository contains the frontend application, built with React and Vite. It provides the interface for submitting notes, viewing AI-generated results, saving tasks, and accessing previously organised information.

## Live Application

https://ai-organiser-mu.vercel.app

## Backend Repository

[View the Backend Repository](https://github.com/rethabileliphalane213-lab/ai-organiser-backend)

## Features

- **Submit notes:** Paste meeting notes, project updates, or other unstructured text.
- **AI-generated summaries:** View a short summary of submitted notes.
- **Action items:** Display extracted tasks with their owners, due dates, priorities, projects, and statuses.
- **Save tasks:** Save organised results through the backend.
- **View saved tasks:** Retrieve previously saved summaries and action items.
- **Loading feedback:** Display a loading indicator while notes are being processed.
- **Input validation:** Prevent empty submissions.

## Tech Stack

- React
- JavaScript
- Vite
- Tailwind CSS
- React Spinners
- Fetch API

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/rethabileliphalane213-lab/ai-organiser.git
```

### 2. Navigate into the project directory

```bash
cd ai-organiser
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add your backend URL:

```env
VITE_BACKEND_URL=http://localhost:4000
```

Replace the URL with your deployed backend URL when connecting to the production backend.

### 5. Start the development server

```bash
npm run dev
```

Vite will provide a local URL where you can access the application.

## Backend Integration

The frontend communicates with the Express backend using the Fetch API.

It uses the following endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/summarise` | Sends notes for AI processing and receives organised results. |
| POST | `/save` | Saves summaries and action items. |
| GET | `/save` | Retrieves previously saved information. |

The backend handles AI processing and database operations. The frontend is responsible for displaying the information and handling user interactions.

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_BACKEND_URL` | Base URL of the backend API. |

**Note:** The frontend environment variable contains a public API URL, not a secret. Never put API tokens, database credentials, or other private keys in frontend environment variables.

## Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Deployment

The frontend is deployed using Vercel.

The application connects to the deployed backend through the `VITE_BACKEND_URL` environment variable configured in the deployment settings.

## Project Structure

The application is organised into React components, with separate components handling the main interface, organised results, and saved tasks.

