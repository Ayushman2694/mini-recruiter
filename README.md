# Mini-Recruiter

A full-stack application for managing candidates, built with Next.js and NestJS.

## Project Structure

- `backend/`: NestJS API server.
- `frontend/`: Next.js web application.

## Prerequisites

- Node.js (v18 or later)
- PostgreSQL
- npm or yarn

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Set up your database and update the `.env` file with your credentials.
5. Start the development server:
   ```bash
   npm run start:dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file based on `.env.example`:
   ```bash
   cp .env.example .env.local
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Features

- **Candidate Management**: View and search for candidates.
- **Authentication**: Simple mock authentication using a shared secret.
- **Database**: Persistent storage using PostgreSQL and TypeORM.

## Environment Variables

### Backend

- `PORT`: The port the backend server listens on (default: 4000).
- `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`: PostgreSQL connection details.
- `JWT_SECRET`: Secret key for authentication verification.

### Frontend

- `NEXT_PUBLIC_API_URL`: The URL of the backend API.
- `NEXT_PUBLIC_JWT_SECRET`: The shared secret for authentication.

### Indexes on DB Schema
- `Name` and `Email`
- `Why` : since we are performing search on basis of name and email so we have to implement the indexing on name and email to retrieve the data fast intitially it wont be useful but later some time when there will be multiple no of records it will help in retrieving the data fast. 

