const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");


// ==========================
// CREATE LEAD
// ==========================
router.post("/", async (req, res) => {
    try {

        const {
            name,
            email,
            source,
            notes,
            followUpDate
        } = req.body;

        // validation
        if (!name || !email || !source) {
            return res.status(400).json({
                message: "All fields (name, email, source) are required"
            });
        }

        const lead = new Lead({
            name,
            email,
            source,
            notes: notes || "",
            followUpDate: followUpDate || null,
            status: "new"
        });

        await lead.save();
        res.status(201).json(lead);

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// ==========================
// GET ALL LEADS
// ==========================
router.get("/", async (req, res) => {
    try {
        const leads = await Lead.find();
        res.json(leads);
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// ==========================
// UPDATE LEAD (STATUS / NOTES / FOLLOWUP)
// ==========================
router.put("/:id", async (req, res) => {
    try {
        const lead = await Lead.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!lead) {
            return res.status(404).json({ message: "Lead not found" });
        }

        res.json(lead);

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// ==========================
// DELETE LEAD
// ==========================
router.delete("/:id", async (req, res) => {
    try {
        const lead = await Lead.findByIdAndDelete(req.params.id);

        if (!lead) {
            return res.status(404).json({ message: "Lead not found" });
        }

        res.json({ message: "Lead deleted successfully" });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});

module.exports = router;