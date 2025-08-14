import express from "express"
import { addIncome,getIncome,getTotalIncome,updateIncome,deleteIncome } from '../controllers/income.js'
const router=express.Router()
import { verifyToken } from "../middleware/authMiddle.js"
router.post("/add",verifyToken, addIncome)
router.get("/:month/:year",verifyToken,getIncome)
router.get("/total/:month/:year",verifyToken,getTotalIncome)
router.put("/update/:id",verifyToken,updateIncome)
router.delete("/delete/:id",verifyToken,deleteIncome)

export default router;