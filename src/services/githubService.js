const axios = require("axios");

const githubClient = axios.create({
  baseURL: "https://api.github.com",
  headers: {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "github-profile-analyzer-api"
  },
  timeout: 15000
});

githubClient.interceptors.request.use((config) => {
  if (process.env.GITHUB_TOKEN) {
    config.headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return config;
});

async function fetchGithubUser(username) {
  const response = await githubClient.get(`/users/${encodeURIComponent(username)}`);
  return response.data;
}

async function fetchGithubRepos(username) {
  const maxPages = Number(process.env.MAX_REPO_PAGES || 5);
  const repos = [];

  for (let page = 1; page <= maxPages; page += 1) {
    const response = await githubClient.get(
      `/users/${encodeURIComponent(username)}/repos`,
      {
        params: {
          per_page: 100,
          page,
          sort: "updated",
          direction: "desc"
        }
      }
    );

    repos.push(...response.data);

    if (response.data.length < 100) {
      break;
    }
  }

  return repos;
}

module.exports = {
  fetchGithubUser,
  fetchGithubRepos
};
