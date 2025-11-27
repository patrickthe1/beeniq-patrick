# Project Roadmap: Film Recording Management System (FRMS)

**Client:** BENNIQ Studio  
**Goal:** Develop a web-based application to manage film records.  
**Tech Stack:** React (Vite), Tailwind CSS, Node.js, Express, MySQL (XAMPP).

## Phase 1: Database Setup (MySQL via XAMPP)
- [ ] **Environment Setup**: Ensure XAMPP is installed and Apache/MySQL services are running.
- [ ] **Database Creation**: Create a database named `BENNIQ`.
- [ ] **Table Creation**: Create a table named `films` with the following schema:
    - `film_id`: INT, Auto-increment, Primary Key
    - `title`: VARCHAR, Title of the film
    - `category`: VARCHAR (Documentary, Music Video, Short Film, Advertisement, etc.)
    - `director`: VARCHAR, Name of director
    - `duration`: INT, Duration in minutes
    - `recording_date`: DATE, Date recorded
    - `status`: VARCHAR (In Production, Editing, Completed)

## Phase 2: Backend Development (FRMS-BACKEND)
- [ ] **Initialization**: Initialize `FRMS-BACKEND` with `npm init`.
- [ ] **Dependencies**: Install `express`, `mysql2`, `cors`, `dotenv`.
- [ ] **Server Setup**: Create `server.js` (or `index.js`) and configure Express.
- [ ] **Database Connection**: Configure connection to local XAMPP MySQL database.
- [ ] **API Implementation**:
    - [ ] `GET /api/films`: Retrieve all films.
    - [ ] `GET /api/films/:id`: Retrieve a single film by ID.
    - [ ] `POST /api/films`: Insert a new film record.
    - [ ] `PUT /api/films/:id`: Update an existing film record.
    - [ ] `DELETE /api/films/:id`: Delete a film record.
- [ ] **Testing**: Test endpoints using Postman or Thunder Client.

## Phase 3: Frontend Setup (FRMS-FRONTEND)
- [ ] **Initialization**: Create React app using Vite (`npm create vite@latest FRMS-FRONTEND -- --template react`).
- [ ] **Styling Setup**: Install and configure Tailwind CSS.
- [ ] **Dependencies**: Install `axios` for API calls and `react-router-dom` for navigation.
- [ ] **Project Structure**: Set up folders for `components`, `pages`, and `services`.

## Phase 4: Frontend Implementation
- [ ] **Routing**: Set up `react-router-dom` in `App.jsx`.
- [ ] **Component Development**:
    - [ ] **FilmList.jsx**: Display a table/grid of all films with Edit/Delete buttons.
    - [ ] **AddFilm.jsx**: Form to add a new film (Title, Category, Director, etc.).
    - [ ] **EditFilm.jsx**: Form to update details of an existing film.
    - [ ] **FilmDetails.jsx**: View to show individual film information.
- [ ] **API Integration**: Connect React components to the Node.js backend using Axios.

## Phase 5: Final Polish & Review
- [ ] **UI/UX Refinement**: Ensure Tailwind styling matches the desired aesthetic.
- [ ] **Functional Testing**: Verify full CRUD (Create, Read, Update, Delete) lifecycle works from the UI.
- [ ] **Code Cleanup**: Remove unused files and format code.
