import express from "express";
import { AsyncHandler } from "../utils/asynchandler.utils.js";
import { userController } from "../controller/user.controller.js";

const router = express.Router();


router.post("/create", AsyncHandler(userController.create))
router.post("/convert", AsyncHandler(userController.convertJsonDataToText))

export default router;