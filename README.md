# Wafid Medical Backend

Express + Sequelize backend for a Wafid/GAMCA style medical workflow.

## Main Modules

- Auth and user roles
- Applicants
- Medical centers
- Appointments and Wafid slip numbers
- Medical reports and passport-based report lookup

## API Base

```text
/api/v1
```

## Core Endpoints

```text
POST   /auth/register
POST   /auth/login

GET    /users
GET    /users/:id
PATCH  /users/:id
DELETE /users/:id

POST   /applicants
GET    /applicants
GET    /applicants/:id
PATCH  /applicants/:id
DELETE /applicants/:id

POST   /medical-centers
GET    /medical-centers
GET    /medical-centers/:id
PATCH  /medical-centers/:id
DELETE /medical-centers/:id

POST   /appointments
GET    /appointments
GET    /appointments/:id
PATCH  /appointments/:id
DELETE /appointments/:id

POST   /medical-reports
GET    /medical-reports
GET    /medical-reports/:id
GET    /medical-reports/passport/:passportNumber
PATCH  /medical-reports/:id
DELETE /medical-reports/:id
```

## Environment

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=wafid
DB_USER=root
DB_PASSWORD=
TOKEN_SECRET=change-me
JWT_EXPIRES_IN=7d
DB_SYNC_ALTER=true
CORS_ORIGIN=http://localhost:3000
```

## Run

```bash
npm install
npm run dev
```
