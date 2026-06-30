const {
  fetchGithubUser,
  fetchGithubRepos
} = require("../services/githubService");
const { buildProfileInsights } = require("../services/analysisService");
const {
  upsertProfile,
  findAllProfiles,
  findProfileByUsername,
  deleteProfileByUsername
} = require("../models/profileModel");
const { isValidGithubUsername } = require("../utils/usernameValidator");

async function analyzeProfile(req, res, next) {
  try {
    const username = req.params.username?.trim();

    if (!isValidGithubUsername(username)) {
      return res.status(400).json({
        success: false,
        message: "Invalid GitHub username"
      });
    }

    const user = await fetchGithubUser(username);
    const repos = await fetchGithubRepos(username);
    const insights = buildProfileInsights(user, repos);
    const savedProfile = await upsertProfile(insights);

    return res.status(201).json({
      success: true,
      message: "GitHub profile analyzed and stored successfully",
      data: savedProfile
    });
  } catch (error) {
    if (error.response?.status === 404) {
      error.statusCode = 404;
      error.message = "GitHub user not found";
    }

    if (error.response?.status === 403) {
      error.statusCode = 403;
      error.message =
        "GitHub API rate limit reached or access denied. Add GITHUB_TOKEN in .env and try again.";
    }

    next(error);
  }
}

async function getAllProfiles(req, res, next) {
  try {
    const profiles = await findAllProfiles();

    return res.status(200).json({
      success: true,
      count: profiles.length,
      data: profiles
    });
  } catch (error) {
    next(error);
  }
}

async function getSingleProfile(req, res, next) {
  try {
    const username = req.params.username?.trim();

    if (!isValidGithubUsername(username)) {
      return res.status(400).json({
        success: false,
        message: "Invalid GitHub username"
      });
    }

    const profile = await findProfileByUsername(username);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found in database. Analyze it first."
      });
    }

    return res.status(200).json({
      success: true,
      data: profile
    });
  } catch (error) {
    next(error);
  }
}

async function deleteProfile(req, res, next) {
  try {
    const username = req.params.username?.trim();

    if (!isValidGithubUsername(username)) {
      return res.status(400).json({
        success: false,
        message: "Invalid GitHub username"
      });
    }

    const deleted = await deleteProfileByUsername(username);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Profile not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile deleted successfully"
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  analyzeProfile,
  getAllProfiles,
  getSingleProfile,
  deleteProfile
};
