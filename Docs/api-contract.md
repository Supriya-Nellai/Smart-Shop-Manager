
# Smart Shop Manager – API Contract

## 1. Overview

The Smart Shop Manager backend uses FastAPI.

Base URL (Development):
http://localhost:8000

Authentication:
Supabase Authentication using Bearer Access Tokens.

## 2. Authentication

Protected endpoints require a valid Supabase access token.

Authorization Header

Authorization: Bearer <access_token>

## 3. API Endpoints

### 3.1 Get Current User

Method: GET

Endpoint: /api/me

Authentication: Required

Purpose:
Returns the currently authenticated user's details.

Success Response (200):

{
  "message": "Authentication successful",
  "user_id": "user-uuid",
  "email": "user@example.com"
}

Error Responses:

401 – Unauthorized
503 – Authentication service unavailable

### 3.2 Check Profile Status

Method: GET

Endpoint: /api/profile-status

Authentication: Required

Purpose:
Checks whether the authenticated user's profile exists
and whether the required profile fields are complete.

Success Response (200):

{
  "profile_exists": true,
  "complete": true
}

Possible Response:

{
  "profile_exists": false,
  "complete": false
}

Error Responses:

401 – Unauthorized
503 – Authentication service unavailable

## 4. Common HTTP Status Codes

200 – Request successful
400 – Bad request
401 – Unauthorized
403 – Forbidden
404 – Resource not found
500 – Internal server error
503 – Authentication service unavailable

## 5. Security Requirements

1. All protected endpoints must verify the Supabase access token.
2. User identity must come from the verified token.
3. Shop-owned data must be restricted using ownership checks.
4. Frontend-provided user IDs must not be trusted for authorization.
5. Database Row Level Security policies must remain enabled.

## 6. Development Notes

Frontend:
React + Vite

Backend:
FastAPI

Database:
Supabase PostgreSQL
