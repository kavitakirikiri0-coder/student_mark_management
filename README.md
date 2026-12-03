# Student Mark Management System

A four-layer Spring Boot REST API with a Bootstrap 5 + Vanilla JavaScript frontend. The UI follows the supplied reference: a blue dashboard header, student entry form, record-management table, edit/delete actions, and report controls.

## Technology
- Java 21, Spring Boot 3.5.6, Spring Web
- Spring Data JPA, Hibernate, MySQL 8
- HTML5, Bootstrap 5, CSS3, Vanilla JavaScript (`fetch()`)

## Run in Eclipse / STS
1. Install JDK 21, Maven, MySQL 8, and Eclipse (Spring Tools optional).
2. Extract the ZIP.
3. In MySQL Workbench, run `database/student_mark_db.sql` (optional: it creates five sample records).
4. Open `src/main/resources/application.properties` and replace `YOUR_MYSQL_PASSWORD` with your MySQL root password. If your MySQL username differs, update it too.
5. Import the extracted folder into Eclipse: **File → Import → Existing Maven Projects**. Select the project folder and click Finish.
6. Right-click `StudentMarkManagementApplication.java` → **Run As → Java Application** (or Spring Boot App).
7. Open **http://localhost:8080** in your browser.

If you prefer to test without MySQL, run with the H2 profile:
`mvn spring-boot:run -Dspring-boot.run.profiles=h2`
H2 uses temporary in-memory data, so it resets when the application stops.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/marks` | Add a mark record (201) |
| GET | `/api/v1/marks` | List all records (200) |
| GET | `/api/v1/marks/{studentId}` | Get one record (200 / 404) |
| PUT | `/api/v1/marks/{studentId}` | Update record (200 / 400 / 404) |
| DELETE | `/api/v1/marks/{studentId}` | Delete record (204 / 404) |
| GET | `/api/v1/marks/reports/threshold?minMarks=35` | Filter by minimum marks |
| GET | `/api/v1/marks/reports/subject?subject=Java` | Filter by subject, case-insensitive |
| GET | `/api/v1/marks/reports/top?limit=5` | Top N scorers |

## Example JSON
```json
{
  "studentName": "Kavita Kirikiri",
  "subject": "Java Programming",
  "marks": 90,
  "examDate": "2026-11-20"
}
```

## Architecture
1. Presentation: `MarkController` exposes REST endpoints; static frontend lives in `src/main/resources/static`.
2. Business: `MarkService` and `MarkServiceImpl` validate business rules and coordinate operations.
3. Persistence: `MarkRepository extends JpaRepository` provides CRUD and derived queries. `StudentMarkDTO` defines and validates the REST request/response shape.
4. Database: `StudentMark` entity maps to the `StudentMarks` table in MySQL.

## Notes
- Marks are restricted to 0–100; student name, subject, and exam date are required.
- The UI labels marks 35+ as Pass and 75+ as Distinction.
- The `spring.jpa.hibernate.ddl-auto=update` setting creates/updates the table automatically. The SQL file is included for manual setup and sample data.
- Bootstrap is loaded from jsDelivr CDN, so the browser needs internet access for Bootstrap styling.












out put link : 
<img width="1906" height="798" alt="Screenshot 2026-11-30 000250" src="https://github.com/user-attachments/assets/b1f02bb5-ad44-4b9d-bf1e-a252e148ceb1" />


local host link :  http://localhost:8080/



## Live Deployment

🚀 Student Mark Management System

[Click here to view the Live Project](https://studentmarkmanagement-production-8b201521.up.railway.app)
