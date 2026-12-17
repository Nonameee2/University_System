# System for University (JWT security)

Run: open pom.xml in IntelliJ, reload Maven, start MySQL, run UniversitySystemApplication.

Demo users (created on first start, like the course demo):
  admin / admin123  (ROLE_ADMIN)
  user  / user123   (ROLE_USER)

1. POST /api/auth/login   {"username":"admin","password":"admin123"}  -> {"token":"...","role":"ADMIN"}
2. Postman: Authorization > Bearer Token > paste the token
3. Call the other endpoints

Rules: /api/auth/** public | GET /api/** USER or ADMIN | POST /api/** ADMIN only
401 = not authenticated (no / bad / expired token) | 403 = authenticated but wrong role

If you ran the previous version, drop the `users` table once: the role STUDENT was renamed to USER.
