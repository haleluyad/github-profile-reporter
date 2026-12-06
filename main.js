
class GitHubUserNotFoundError extends Error {
    constructor(username) {
       super("GitHub user not found: " + username);
         this.name = "GitHubUserNotFoundError";
    }
}

class GitHubReporter {
    constructor(username) {
        this.username = username;
    }

    async getReport() {
        const profileUrl = `https://api.github.com/users/${this.username}`;

        const reposUrl = `https://api.github.com/users/${this.username}/repos?per_page=10&sort=updated`;

        const [profileResponse, reposResponse] = await Promise.all([
            fetch(profileUrl, {
                headers: {
                    "User-Agent": "GitHub-Profile-Reporter"
                }
            }),
            fetch(reposUrl, {
                headers: {
                    "User-Agent": "GitHub-Profile-Reporter"
                }
            })
        ]);

        const responses = [profileResponse, reposResponse];

        for (const response of responses) {
            if (response.status === 404) {
                throw new GitHubUserNotFoundError(this.username);
            }

            const remaining = response.headers.get("x-ratelimit-remaining");

            if (
                (response.status === 403 || response.status === 429) &&
                remaining === "0"
            ) {
                throw new Error("RATE_LIMIT");
            }

            if (!response.ok) {
                throw new Error("GitHub request failed.");
            }
        }

        const profile = await profileResponse.json();
        const repositories = await reposResponse.json();

        const formattedRepositories = repositories.map((repo) => {
            return {
                name: repo.name,
                language: repo.language || "No language listed",
                stars: repo.stargazers_count
            };
        });

        const totalStars = formattedRepositories.reduce((total, repo) => {
            return total + repo.stars;
        }, 0);

        const mostStarredRepository = formattedRepositories.reduce(
            (mostStarred, repo) => {
                if (mostStarred === null || repo.stars > mostStarred.stars) {
                    return repo;
                }

                return mostStarred;
            },
            null
        );

        const report = {
            username: profile.login,
            name: profile.name || profile.login,
            bio: profile.bio || "No bio provided",
            followers: profile.followers,
            publicRepos: profile.public_repos,
            repositories: formattedRepositories,
            repositoriesShown: formattedRepositories.length,
            totalStars: totalStars,
            mostStarredRepository: mostStarredRepository
                ? mostStarredRepository.name
                : "None"
        };

        return report;
    }

    formatReport(report) {
        let output = `
============================================
        GITHUB PROFILE REPORTER
============================================

Username: ${report.username}
Name: ${report.name}
Bio: ${report.bio}
Followers: ${report.followers}
Public repositories on GitHub: ${report.publicRepos}
Repositories shown: ${report.repositoriesShown}

RECENTLY UPDATED REPOSITORIES
--------------------------------------------
`;

        report.repositories.forEach((repo, index) => {
            output += `${index + 1}. ${repo.name} | ${repo.language} | ${repo.stars} stars\n`;
        });

        output += `
--------------------------------------------

Total stars in shown repositories: ${report.totalStars}
Most starred shown repository: ${report.mostStarredRepository}
`;

        return output;
    }
}

const reporter1 = new GitHubReporter("octocat");
const reporter2 = new GitHubReporter("torvalds");

const reporters = [reporter1, reporter2];

async function runReports() {
    for (const reporter of reporters) {
        try {
            const report = await reporter.getReport();

            const formattedReport = reporter.formatReport(report);

            console.log(formattedReport);

        } catch (error) {
            if (error instanceof GitHubUserNotFoundError) {
                console.log(error.message);

            } else if (error.message === "RATE_LIMIT") {
                console.log("GitHub rate limit reached. Try again later.");

            } else if (error instanceof TypeError) {
                console.log("Could not reach GitHub. Check your connection.");

            } else {
                console.log("GitHub request failed.");
            }

        } finally {
            console.log("Report attempt finished.\n");
        }
    }
}

runReports();
