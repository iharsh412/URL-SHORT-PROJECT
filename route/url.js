const express = require("express");
const router = express.Router();
const {handleGenerateShortId,handleGetRedirectToId,handleGetAnalyticsOfId} = require("../controller/url")

router
.route("/")
.post(handleGenerateShortId);

router
.route("/:id")
.get(handleGetRedirectToId);

router
.route("/analytics/:id")
.get(handleGetAnalyticsOfId);

module.exports = router;

