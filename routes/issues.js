import express from "express";
import { createIssue, getIssues, getIssueById, updateIssue, deleteIssue } from "../controllers/issues.js";

const router = express.Router();

// Create issue
router.post("/",createIssue);

// List issues
router.get("/", getIssues);

// Get issue by ID
router.get("/:id",getIssueById);

// Update issue
router.patch("/:id", updateIssue);

// Delete issue
router.delete("/:id", deleteIssue);

export default router;
