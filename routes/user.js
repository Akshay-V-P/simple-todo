const router = require("express").Router();
const userController = require("../controller/userController")

router.get("/homepage", userController.renderHomepage);

module.exports = router;