# Notes and Task API

This is a backend project built using Node.js, Express.js, and MongoDB.

The main purpose of this project is to manage notes through API requests. Users can add new notes, view existing notes, update them, and delete them. It also includes options to filter, sort, and view notes page by page.

## How to Run the Project

1. Clone the repository:

   `git clone https://github.com/Vaishnavi-biradar24/notes-task-api.git`

2. Go to the project folder:

   `cd notes-task-api`

3. Install the required packages:

   `npm install`

4. Create a `.env` file in the main project folder and add your MongoDB connection:

   `MONGO_URI=mongodb://127.0.0.1:27017/notes_task_api`

5. Start the server:

   `npm start`

## API Endpoints

The server runs at: `http://localhost:3000`

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/` | Checks if the server is running |
| POST | `/api/notes` | Adds a new note |
| GET | `/api/notes` | Shows all notes |
| PUT | `/api/notes/:id` | Updates an existing note |
| DELETE | `/api/notes/:id` | Deletes a note |

### Note Fields

Each note contains the following fields:

- `title` – Required note title.
- `description` – Required note description.

### Filtering, Sorting and Pagination

The notes list can also be accessed in different ways:

- `title` – Finds notes based on their title.
- `sortBy` – Sorts notes by title or description.
- `order` – Sorts in ascending (`asc`) or descending (`desc`) order.
- `page` – Selects which page of results to view.
- `limit` – Sets how many notes should be shown on one page.

By default, the API displays 10 notes per page, starting from page 1.

Example:

`http://localhost:3000/api/notes?title=study&sortBy=title&order=asc&page=1&limit=10`

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- express-validator

## Features

- Add, view, update, and delete notes.
- Check note details before saving or updating.
- Handle errors and invalid requests.
- Search notes using their titles.
- Sort notes by title or description.
- Display notes using pagination.
- Postman collection included for testing API endpoints.