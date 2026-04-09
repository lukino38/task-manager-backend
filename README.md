# Task Manager Backend API

Backend API server for the Task Manager application, enabling data sharing between web and mobile devices.

## Features

- RESTful API for task management
- CORS enabled for cross-origin requests
- In-memory storage (can be replaced with a database)
- Runs on port 8083

## Installation

```bash
cd backend
npm install
```

## Running the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:8083`

## API Endpoints

### Health Check
- **GET** `/api/health`
  - Returns server status
  - Response: `{ "status": "ok", "timestamp": "2026-04-09T12:00:00.000Z" }`

### Get All Tasks
- **GET** `/api/tasks`
  - Returns array of all tasks
  - Response: `Task[]`

### Get Single Task
- **GET** `/api/tasks/:id`
  - Returns a single task by ID
  - Response: `Task`
  - Error: 404 if task not found

### Create Task
- **POST** `/api/tasks`
  - Creates a new task
  - Body: `{ id, title, description?, completed?, createdAt?, updatedAt? }`
  - Response: Created `Task`
  - Error: 400 if ID or title missing

### Update Task
- **PUT** `/api/tasks/:id`
  - Updates an existing task
  - Body: Partial `Task` object
  - Response: Updated `Task`
  - Error: 404 if task not found

### Delete Task
- **DELETE** `/api/tasks/:id`
  - Deletes a task
  - Response: 204 No Content
  - Error: 404 if task not found

## Task Object Structure

```typescript
{
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string; // ISO 8601 format
  updatedAt: string; // ISO 8601 format
}
```

## Network Configuration

### For Mobile Access

To access the API from mobile devices on the same network:

1. Find your computer's local IP address:
   - **Windows**: Run `ipconfig` in Command Prompt, look for IPv4 Address
   - **Mac/Linux**: Run `ifconfig` or `ip addr`, look for inet address

2. Update the API configuration in the mobile app:
   - Edit `src/config/api.config.ts`
   - Change `localhost` to your local IP address
   - Example: `http://192.168.1.100:8083`

3. Ensure your firewall allows connections on port 8083

4. Make sure both devices are on the same network

## Production Considerations

For production use, consider:

1. **Database**: Replace in-memory storage with a proper database (PostgreSQL, MongoDB, etc.)
2. **Authentication**: Add user authentication and authorization
3. **Environment Variables**: Use `.env` file for configuration
4. **Error Handling**: Implement comprehensive error handling
5. **Logging**: Add proper logging mechanism
6. **Rate Limiting**: Implement rate limiting to prevent abuse
7. **HTTPS**: Use HTTPS in production
8. **Validation**: Add request validation middleware

## Made with Bob