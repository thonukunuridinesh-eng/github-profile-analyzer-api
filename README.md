# GitHub Profile Analyzer API

A backend REST API built with **Node.js**, **Express.js**, **MySQL**, and the **GitHub Public REST API**.  
It analyzes a GitHub user profile, stores useful insights in a MySQL database, and exposes APIs to retrieve analyzed profiles.

---

## Features

- Fetch public GitHub profile data using username
- Fetch public repository data from GitHub
- Store analyzed profile data in MySQL
- Store useful insights:
  - Public repositories count
  - Followers count
  - Following count
  - Public gists count
  - Total stars from repositories
  - Total forks from repositories
  - Top programming language
  - Language distribution
  - Profile score
  - GitHub account creation date
- API to get all analyzed profiles
- API to get single analyzed profile
- API to delete analyzed profile
- Error handling for invalid username, user not found, and GitHub API rate limit
- Optional GitHub token support for better API limit
- Basic API security using Helmet and rate limiting

---

## Tech Stack

- Node.js
- Express.js
- MySQL
- GitHub REST API
- Axios
- mysql2
- dotenv
- CORS
- Helmet
- Morgan

---

## Project Structure

```text
github-profile-analyzer-api/
│
├── database/
│   ├── schema.sql
│   └── export_sample.sql
│
├── postman/
│   └── GitHub_Profile_Analyzer_API.postman_collection.json
│
├── scripts/
│   └── setupDatabase.js
│
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── profileController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── profileModel.js
│   ├── routes/
│   │   └── profileRoutes.js
│   ├── services/
│   │   ├── analysisService.js
│   │   └── githubService.js
│   └── utils/
│       ├── dateFormatter.js
│       ├── scoreCalculator.js
│       └── usernameValidator.js
│
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

---

## API Endpoints

### Health Check

```http
GET /api/health
```

### Analyze GitHub Profile

```http
POST /api/profiles/analyze/:username
```

Example:

```http
POST /api/profiles/analyze/octocat
```

### Get All Stored Profiles

```http
GET /api/profiles
```

### Get Single Stored Profile

```http
GET /api/profiles/:username
```

Example:

```http
GET /api/profiles/octocat
```

### Delete Stored Profile

```http
DELETE /api/profiles/:username
```

Example:

```http
DELETE /api/profiles/octocat
```

---

## Database Schema

The database schema is available in:

```text
database/schema.sql
```

Main table:

```sql
analyzed_profiles
```

Important columns:

- username
- github_id
- profile_url
- public_repos
- public_gists
- followers
- following
- total_stars
- total_forks
- top_language
- languages
- profile_score
- github_created_at
- last_analyzed_at

---

