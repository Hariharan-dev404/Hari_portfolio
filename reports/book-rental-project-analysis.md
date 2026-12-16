# Book Rental (PageLoft) – Project Analysis

- **Source**: `H:\Book_rental` (`https://github.com/Hariharan-dev404/bookrental_project.git`)
- **Stack**: React 18, Vite 5, React Router DOM 6, Axios, Lucide React | Spring Boot 3.3.5 (Java 17+), Spring Security, Spring Data JPA, JJWT, Spring Mail | MySQL 8.
- **Confirmed Features**:
  - JWT Authentication (username/email login, registration, password reset OTP, `ADMIN`/`USER` RBAC).
  - Book Catalog & Search (10 genres, search by title/author, stock availability).
  - Purchase (`BUY`) & Rental (`RENT` for 7, 14, or 30 days with refundable security deposit).
  - UPI Deep Link (`upi://pay?...`) & QR Code generation; payments remain `PENDING` until manually verified by an admin.
  - Admin Dashboard (book CRUD, user management, payment verification/rejection, tracking IDs, rental return & deposit refund processing).
  - SMTP Email Notifications for order confirmations and admin alerts.
