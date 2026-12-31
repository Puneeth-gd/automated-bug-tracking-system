# Backend API Testing and Slack Integration

## 1. Project Overview

**Project Name:** Automated Bug Tracking System

**My Responsibilities:**
- Backend API Testing
- Slack Notification Integration

The purpose of this work is to test the backend APIs and integrate Slack to send automatic notifications whenever a new bug is created.

## 2. Backend API Endpoints

**Base URL:** `http://localhost:8081/api/bugs`

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/bugs` | Create a new bug |
| GET | `/api/bugs` | Retrieve all bugs |
| GET | `/api/bugs/{id}` | Retrieve a bug by ID |
| PUT | `/api/bugs/{id}` | Update an existing bug |
| DELETE | `/api/bugs/{id}` | Delete a bug |

## 3. API Testing Using Postman

Postman was used to test the backend REST APIs.

### Test Cases

| Test Case | Expected Result | Actual Result |
|---|---|---|
| Create Bug | 200 OK | Passed |
| Get All Bugs | 200 OK | Passed |
| Get Bug By ID | 200 OK | Passed |
| Update Bug | 200 OK | Passed |
| Delete Bug | 204 No Content | Passed |
| Get Deleted Bug | 404 Not Found | Passed |

All the above API test cases were successfully verified.

## 4. Slack Notification Integration

Slack was integrated with the backend to send automatic notifications whenever a new bug is created.

### Implementation

- Created a Slack app named Bug Tracking Notifications.
- Enabled Incoming Webhooks.
- Configured the webhook URL using an environment variable.
- Created `SlackNotificationService.java`.
- Updated `BugService.java` to trigger Slack notifications after saving a new bug.

### Notification Details

The Slack notification contains:
- Bug title
- Bug description
- New bug creation notification

### Testing

Created a test bug through Postman.

**Result:** The notification was successfully received in the Slack channel `#all-automated-bug-tracking-team`.

## 5. Database and Docker Configuration

- Database: MySQL 8.4
- Database Name: `bug_tracking_db`
- Database User: `buguser`
- Docker Compose was used to manage the backend and MySQL containers.
- The backend connects to MySQL using the configured database URL.
- Environment variables are used to manage database credentials securely.

### Running the Project

The following command builds and starts the containers:

```bash
docker compose up -d --build
```

The backend runs on port `8081`.

## 6. Git and GitHub

- Git was used for version control.
- Project branch: `testing`
- Slack integration and related backend changes were committed and pushed to GitHub.

### Commit Details

**Commit ID:** `7af6c7d`

**Commit Message:** `Add Slack notifications for new bugs`

The Postman API testing collection was also added to the repository.

## 7. Security Configuration

- Database credentials are stored in the `.env` file.
- Slack webhook URL is stored as an environment variable.
- The `.env` file is excluded from Git tracking using `.gitignore`.
- Sensitive credentials are not included in the GitHub repository.

This helps protect database credentials and Slack webhook information.


## 8. Screenshots and Testing Evidence

### 1. Create Bug API – Postman
![Create Bug API](screenshots/01-create-bug.png)

### 2. Get All Bugs API – Postman
![Get All Bugs API](screenshots/02-get-all-bugs.png)

### 3. Slack Notification
![Slack Notification](screenshots/03-slack-notification.png)