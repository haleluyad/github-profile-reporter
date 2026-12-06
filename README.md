# GitHub Profile Reporter

## About the Project

GitHub Profile Reporter is a JavaScript console application that uses the GitHub REST API to retrieve public profile information and recently updated repositories for two GitHub users.

It generates separate reports containing profile details, repository information, programming languages, and star statistics.

## Features

- Fetches two GitHub user profiles.
- Retrieves up to 10 recently updated repositories per user.
- Displays profile information and repository details.
- Calculates total repository stars.
- Identifies the most-starred repository.
- Handles missing users, rate limits, and network failures.

## Technologies Used

- JavaScript (ES6+)
- Node.js 22 or later
- GitHub REST API
- Built-in Fetch API

## Week 2 Concepts Demonstrated

- **Classes and Objects:** Created a `GitHubReporter` class and two separate instances.
- **Constructors and this:** Used a constructor to store each username in `this.username`.
- **Async/Await:** Used asynchronous functions to handle API requests.
- **Promises:** Used Promises returned by `fetch()`.
- **Promise.all():** Fetches profile and repository data in parallel.
- **Error Handling:** Used `try`, `catch`, `finally`, and `throw`.
- **Custom Error Class:** Created `GitHubUserNotFoundError` for nonexistent users.
- **Array Methods:** Used `map()`, `reduce()`, and `forEach()` to process repository data.

### Alternative Promise Chain

The actual application uses async/await. The following is an alternative way to consume `getReport()`:

```javascript
reporter1.getReport()
    .then((report) => {
        console.log(reporter1.formatReport(report));
    })
    .catch((error) => {
        console.log(error.message);
    })
    .finally(() => {
        console.log("Report attempt finished.");
    });
```

- `.then()` handles successful results.
- `.catch()` handles rejected Promises.
- `.finally()` executes after the Promise settles.

## Questions

**1. Why can the profile and repository requests run in parallel?**

Because they are independent requests. Neither request depends on the result of the other, so `Promise.all()` allows both to run concurrently.

**2. Why do you await response.json() after awaiting fetch()?**

Because `fetch()` returns a Response object, while `response.json()` asynchronously converts the response body into a JavaScript object.

**3. How does an HTTP 404 differ from a rejected fetch() request?**

A 404 means the server responded but the requested user was not found. A rejected fetch usually indicates a network or connection failure.

**4. What does this.username refer to for each reporter instance?**

It refers to the username stored in the current reporter object. Each instance has its own username.

**5. Which callbacks appear in your program, and when do they run?**

The project uses callbacks in `map()`, `reduce()`, and `forEach()`. They execute for each array element during repository processing. These callbacks are synchronous, unlike Promise callbacks such as `.then()`.

## How to Run

**Requirements:** Node.js 22 or later and an internet connection.

1. Clone or download the repository.
2. Open the project folder in the terminal.
3. Run:

```bash
node main.js
```

To change the GitHub users, edit the two `GitHubReporter` instances at the bottom of `main.js`.

No external packages are required.

## Sample Output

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
2. Hello-World | No language listed | 4095 stars
3. Spoon-Knife | HTML | 14264 stars

Total stars in shown repositories: 22871
Most starred shown repository: Spoon-Knife

Report attempt finished.
```

### Missing User Example

```text
GitHub user not found: made-up-user-123456
Report attempt finished.
```

## Author

**Haleluya Desalegn**

GitHub: https://github.com/haleluyad

## Project Context

BeXpert – AI-Powered Backend Development

Week 2: Asynchronous JavaScript Fundamentals and Object-Oriented Basics for Backend Development.