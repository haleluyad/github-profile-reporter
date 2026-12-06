# GitHub Profile Reporter

## Description
GitHub Profile Reporter is a JavaScript application that uses the GitHub REST API to retrieve and display GitHub user profile information and repository statistics.

The application generates reports for multiple GitHub users, including their profile details, recently updated repositories, total stars, and most-starred repository.

## Features
- Fetches GitHub user profile information.
- Retrieves recently updated repositories.
- Displays username, name, bio, followers, and public repository count.
- Displays repository names, programming languages, and star counts.
- Calculates the total stars of the displayed repositories.
- Identifies the most-starred repository.
- Handles users who do not exist.
- Handles GitHub API rate limits.
- Handles network errors.

## Technologies Used
- JavaScript (ES6+)
- Node.js
- GitHub REST API
- Fetch API

## JavaScript Concepts Used
- Classes and objects
- Constructors and inheritance
- Custom error classes
- Async/await
- Promises and Promise.all()
- Fetch API
- try...catch...finally
- Array methods: map(), reduce(), and forEach()
- Template literals
- Object and array manipulation

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/haleluyad/github-profile-reporter.git
```

### 2. Navigate to the project directory

```bash
cd github-profile-reporter
```

### 3. Run the application

```bash
node main.js
```

**Requirements:** Node.js 18 or later.

No additional packages are required.

## GitHub API Endpoints

The application uses the following GitHub REST API endpoints:

**User Profile:**
```text
https://api.github.com/users/{username}
```

**User Repositories:**
```text
https://api.github.com/users/{username}/repos?per_page=10&sort=updated
```

## Example Output

```text
============================================
        GITHUB PROFILE REPORTER
============================================

Username: octocat
Name: The Octocat
Bio: No bio provided
Followers: 25561
Public repositories on GitHub: 8
Repositories shown: 8

RECENTLY UPDATED REPOSITORIES
--------------------------------------------
1. git-consortium | No language listed | 640 stars
2. Hello-World |