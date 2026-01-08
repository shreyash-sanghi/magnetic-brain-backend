import express from "express";
import userRouter from "./user.route.js";
import uplodeProduct from "./uplodeProduct.router.js";
const router = express.Router();

router.use("/user",userRouter);
router.use("/uplode-product",uplodeProduct);

export default router;