# React Code Sandbox

A scalable React code sandbox with a frontend editor and backend build service. Users can create, edit, and build React applications in isolated environments.

## Features

- **Code Editor**: Monaco Editor with TypeScript/React syntax highlighting
- **File Management**: File tree viewer and editor
- **Live Preview**: Built apps displayed in iframe
- **Isolated Builds**: Each user gets their own sandbox environment
- **Real-time Building**: Webpack-based build system
- **Scalable Architecture**: Separate frontend and backend services

## Architecture

- **Frontend**: React + Vite + Monaco Editor (Port 3000)
- **Backend**: Express + TypeScript + Webpack (Port 3001)
- **Build System**: Webpack with Babel for React/TypeScript compilation
- **File Storage**: File system based (easily replaceable with cloud storage)

## Quick Start

1. **Install dependencies**:
   ```bash
   npm run install:all
   ```

2. **Start both services**:
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on http://localhost:3001
   - Frontend app on http://localhost:3000

3. **Open your browser** to http://localhost:3000

## Manual Setup

If you prefer to run services separately:

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Usage

1. **Create New Sandbox**: Click "New" to create a fresh React app
2. **Edit Code**: Select files from the file tree and edit in Monaco Editor
3. **Build & Preview**: Click "Build & Run" to compile and preview your app
4. **Live Updates**: Make changes and rebuild to see updates

## Default App Structure

Each sandbox comes with:
- `src/index.tsx` - React app entry point
- `src/App.tsx` - Main React component
- `public/index.html` - HTML template
- `package.json` - Dependencies configuration

## API Endpoints

- `POST /api/sandbox` - Create new sandbox
- `GET /api/sandbox/:id/files` - Get sandbox files
- `PUT /api/sandbox/:id/files` - Update sandbox files
- `POST /api/sandbox/:id/build` - Build sandbox
- `GET /api/sandbox/:id/preview` - Serve built app

## Scalability Features

- **Isolated Environments**: Each sandbox runs in its own directory
- **Concurrent Builds**: Multiple users can build simultaneously
- **Resource Management**: Webpack builds are contained per sandbox
- **Stateless Design**: Easy to scale horizontally

## Future Enhancements

- User authentication and persistence
- Cloud storage integration (AWS S3, etc.)
- Docker containerization for builds
- Real-time collaboration
- Package management (npm install)
- Custom build configurations
- Deployment integration

## Tech Stack

**Frontend:**
- React 18
- TypeScript
- Vite
- Monaco Editor
- Axios

**Backend:**
- Node.js
- Express
- TypeScript
- Webpack 5
- Babel

## Development

The project uses TypeScript throughout for type safety. The backend handles file management and building, while the frontend provides the editing interface.

Build artifacts are stored in the `backend/builds` directory, and sandbox files in `backend/sandboxes`.