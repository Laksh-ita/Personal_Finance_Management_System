import express from "express"
const router=express.Router()
import { verifyToken } from "../middleware/authMiddle.js"
import { insertBudget,getBudget,updateBudget } from "../controllers/budget.js"

router.post("/insert",verifyToken,insertBudget);
router.get("/list/:month/:year",verifyToken,getBudget)
router.put("/update/:category",verifyToken,updateBudget)

export default router