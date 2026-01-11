const express = require('express');
const { Event } = require('../models')

const router = express.Router();

router.post("/addevent", async (req, res) => {
    try {
        const { title, description, startTime, endTime, date } = req.body;
        const event = await Event.create({
            title, description, startTime, endTime, date
        });
        res.status(201).json(event);
    } catch (error) {

        res.status(500).json({ error: error.message });
    }
});
router.get("/allevents", async (req, res) => {
    try {
        const events = await Event.findAll();
        res.json(events);
    } catch (error) {
        res.json({message:error.message});
    }
})
router.put("/editEvent/:id", async (req, res) => {
    const event = await Event.findByPk(req.params.id);

    if (!event) {
        return res.status(404).json({ message: "event not found" });
    }

    const { title, description, startTime, endTime, date } = req.body;

    await event.update({
        title,
        description,
        startTime,
        endTime,
        date
    });

    res.json(event);
});

router.delete("/deleteEvent/:id", async (req, res) => {
    const deleted = await Event.destroy({
        where: { id: req.params.id }
    });

    if (!deleted) {
        return res.status(404).json({ message: "Event not found" });
    }

    res.json({ message: "Event deleted successfully" });
});

module.exports = router;