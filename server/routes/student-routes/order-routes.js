const express = require("express");
const router = express.Router();
const { createOrder, captureOrderAndFinalizeOrder } = require("../../controllers/student-controller/order-controller");

router.post("/create-order", createOrder);
router.post("/capture-order", captureOrderAndFinalizeOrder);

module.exports = router;