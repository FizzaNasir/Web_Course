const { Router } = require("express");
const {
    allNotes, 
    addNote, 
    editNote, 
    deleteNote, 
    notesById,
    notesByUserId} = require('../Controller/notesController.js')

const notesRoutes = Router();

//static routes
notesRoutes.get("/", allNotes);
notesRoutes.post("/", addNote);
notesRoutes.get("/user", notesByUserId);

//dynmaic routes
notesRoutes.get("/:id", notesById);
notesRoutes.put("/:id", editNote);
notesRoutes.post("/:id", deleteNote);

module.exports = notesRoutes
