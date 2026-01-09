const express = require("express");
const router = new express.Router();
const utilities = require("../utilities/");
const apiController = require("../controllers/apiController");

router.get("/professional", apiController.getProfessionalData);

module.exports = router;