# Study Timer System

This is a full-stack study timer application with a JavaScript frontend, a TypeScript backend, and a MySQL database.

## Features

- Start, pause, resume, stop, and cancel a study timer.
- View study statistics for the day, week, month, and year.
- Simple and intuitive user interface.

## Project Structure

- `/frontend`: Contains the vanilla JavaScript frontend.
- `/backend`: Contains the TypeScript and Node.js backend.
- `/database`: Contains the SQL schema and sample data.

## Setup and Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   ```

2. **Backend Setup:**
   - Navigate to the `backend` directory: `cd backend`
   - Install dependencies: `npm install`
   - Create a `.env` file and copy the contents of `.env.example`.
   - Start the development server: `npm run dev`

3. **Frontend Setup:**
   - Navigate to the `frontend` directory: `cd frontend`
   - Start a simple web server. For example, using Python: `python3 -m http.server`

4. **Database Setup:**
   - Make sure you have a MySQL server running.
   - Use a MySQL client to execute the `database/schema.sql` and `database/sample-data.sql` scripts.

## Future Enhancements

- **Authentication:** Implement user authentication to allow users to have their own private data.
- **Detailed History:** Provide a detailed history of study sessions.
- **Data Export:** Allow users to export their study data.
- **Notifications:** Send notifications to remind users to take breaks.
