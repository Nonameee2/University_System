# University System - Angular 14 front-end

## Requirements (same as the course)
- Node.js 16.x  (Angular 14 needs Node 14 or 16)
- Angular CLI 14:  npm install -g @angular/cli@14
- The Spring Boot back-end running on http://localhost:8080 (with MySQL started)

## Run
    npm install
    ng serve --open

The app opens on http://localhost:4200

## Log in
- admin / admin123  -> can read and add data
- user  / user123   -> read only
- or click "Register" to create a new USER account

## Pages
| URL                       | What it does                                  | Who          |
|---------------------------|-----------------------------------------------|--------------|
| /login, /register         | Log in and create an account                  | everyone     |
| /programs                 | List programs, add a program                  | add = ADMIN  |
| /courses                  | List courses, add a course                    | add = ADMIN  |
| /students                 | List students, add a student                  | add = ADMIN  |
| /students/:id/courses     | Courses of the student (program+year+term)    | logged in    |
| /study-plan               | Add a course to a program/year/term           | ADMIN        |

## How the JWT works here
1. LoginComponent -> AuthService.login() -> POST /api/auth/login
2. The token is saved in localStorage (TokenStorage)
3. JwtInterceptor adds  Authorization: Bearer <token>  to every request
4. If the server answers 401 the interceptor clears the token and goes to /login
5. AuthGuard / AdminGuard protect the pages in the browser (the real protection is still in Spring Boot)

## Where to change the back-end address
src/environments/environment.ts  ->  apiUrl
