const express = require('express');
const router = express.Router();
const Note = require('../models/note');
const { validationResult } = require('express-validator');
const noteValidation = require('../middleware/noteValidation');

// Create Note
router.post('/', noteValidation, async (req, res, next) => {    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            errors: errors.array()
        });
    }

    try {
        const note = await Note.create(req.body);
        res.status(201).json(note);
    } 
    catch (error) {
        next(error);
    }
});

// Get All Notes
router.get('/', async (req, res, next) => {
    try {
        const notes = await Note.find();
        res.status(200).json(notes);
    } 
    catch (error) {
        next(error);
    }
});

// Update Note
router.put('/:id', noteValidation, async (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            errors: errors.array()
        });
    }

    try {
        const note = await Note.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        res.status(200).json(note);
    } 
    catch (error) {
        next(error);
    }
});


// Delete Note
router.delete('/:id', async (req, res, next) => {
    try {
        const note = await Note.findByIdAndDelete(req.params.id);
        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }
        res.status(200).json({ message: 'Note deleted successfully' });
    }
    catch (error) {
        next(error);
    }
});

module.exports = router;