import express from "express"
import { addExpense,type_expense,getExpense,getTotalExpense,updateExpense,deleteExpense } from "../controllers/expense.js"
import { verifyToken } from "../middleware/authMiddle.js"
const router=express.Router()


router.post("/add", verifyToken,addExpense);
router.get("/types",verifyToken,type_expense);
router.get("/:type/:month/:year",verifyToken,getExpense)
router.get("/total/:type/:month/:year",verifyToken,getTotalExpense)
router.put("/update/:id",verifyToken,updateExpense);

router.delete("/delete/:id",verifyToken,deleteExpense)

export default router;