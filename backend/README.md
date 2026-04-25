# Barangay Incident Reporting System - Backend (MVP)

Simple Node.js + Express + MongoDB backend for MVP features:
- User authentication
- Role-based authorization (resident, admin, personnel)
- Incident reporting and incident status updates

## 1. Setup

1. Open terminal in `backend` folder.
2. Install dependencies:
   - `npm install`
3. Create `.env` file from `.env.example` and update values.
4. Start server:
   - Development: `npm run dev`
   - Production: `npm start`

## 2. Folder Structure

```text
backend/
  docs/
    api-documentation.md
  src/
    config/
      db.js
    controllers/
      authController.js
      incidentController.js
    middlewares/
      authMiddleware.js
      errorMiddleware.js
      validateRequest.js
    models/
      Incident.js
      User.js
    routes/
      authRoutes.js
      incidentRoutes.js
    utils/
      generateToken.js
    app.js
    server.js
```

## 3. Work Breakdown Mapping

- 1.1 Set up Node.js and Express project structure
  - Done with organized folders and startup files.
- 1.2 Configure environment variables and basic security settings
  - Done with `.env.example`, `helmet`, `cors`, and JWT.
- 1.3 Design REST API endpoints for users and incidents
  - Done in auth and incident routes.
- 1.4 Create API documentation
  - Done in `docs/api-documentation.md`.
- 1.5 Implement user authentication and role-based authorization
  - Done with register/login/JWT and role middleware.
- 1.6 Develop incident reporting API for residents
  - Done with resident create/list endpoints.
- 1.7 Develop incident management API for administrators
  - Done with admin list/update endpoints.
- 1.8 Develop assigned incident update API for personnel
  - Done with personnel list/update endpoints.
- 1.9 Implement input validation and error handling
  - Done with `express-validator` and centralized error middleware.

## 4. Notes

- Keep roles controlled by admin in real production setup.
- Use stronger secrets and HTTPS in deployment.
