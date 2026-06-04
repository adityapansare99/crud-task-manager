# TaskFlow - CRUD Task Manager

A simple and beautiful CRUD (Create, Read, Update, Delete) Task Manager built with Node.js, Express, and vanilla JavaScript.

## Features

- ✅ **Create** new tasks with title, description, and priority level
- 📖 **Read** and view all tasks with filtering (All / Active / Completed)
- ✏️ **Update** task details and priority via modal editor
- 🗑️ **Delete** tasks with confirmation
- 🔍 **Search** tasks in real-time with debounced input
- 🎯 **Priority Levels** - High, Medium, Low with color-coded badges
- 📊 Real-time task statistics
- 🔃 Auto-sort by priority (High → Medium → Low)
- 🎨 Modern dark theme with animations

## Tech Stack

- **Backend:** Node.js + Express
- **Frontend:** HTML, CSS, JavaScript (Vanilla)
- **Storage:** JSON file-based storage

## Getting Started

```bash
# Install dependencies
npm install

# Start the server
npm start
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a single task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## License

MIT
