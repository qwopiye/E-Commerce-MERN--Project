const router = require("express").Router();
const {
  createCheckoutSession
} = require("../Controllers/paymentController");

router.post("/checkout", createCheckoutSession);

module.exports = router;