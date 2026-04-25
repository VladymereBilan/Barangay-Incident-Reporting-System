# Barangay Incident Reporting - Frontend (MVP)

Simple React frontend for the MVP screens:
- Login screen for all users
- Resident dashboard (submit and view incidents)
- Admin dashboard (view and update incidents)
- Personnel dashboard (view assigned incidents and update progress)

## Quick Start

1. Copy `.env.example` to `.env`.
2. Make sure `VITE_API_BASE_URL` points to your backend.
3. Install dependencies:
	- `npm install`
4. Start frontend:
	- `npm run dev`

## Frontend WBS Coverage

- 2.1 React project structure: done using Vite + reusable components.
- 2.2 Wireframes: to be created by your team (recommended before major UI changes).
- 2.3 Login screen: done in login form.
- 2.4 Resident dashboard: done (report + list own incidents).
- 2.5 Admin dashboard: done (view all + update/assign incidents).
- 2.6 Personnel dashboard: done (view assigned + update status/notes).
- 2.7 Incident report form: done with clear required fields.
- 2.8 Validation and friendly messages: done for login and incident actions.
- 2.9 Responsive and easy navigation: done with mobile-friendly layout and topbar.

## Wireframe Advice (for your team)

Keep each wireframe focused on user goals:
1. Login: email, password, submit, and error state.
2. Resident dashboard: one panel for report form and one panel for report list.
3. Admin dashboard: incident list with inline update fields (status, assignment, notes).
4. Personnel dashboard: assigned list with status and notes update controls.

This makes your design and your code easy to explain during presentation.
