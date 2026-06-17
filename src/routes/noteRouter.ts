import express  from "express";
import { deleteNote, getnotes, getSingleNote, postNote, updateNote } from "../controller/noteController";
import { requireAuth } from "../middleware/validation";

const router = express.Router()

router.get('/', requireAuth, getnotes)
router.get('/:id', requireAuth, getSingleNote)
router.post('/', requireAuth, postNote)
router.put('/:id', requireAuth, updateNote)
router.delete('/:id', requireAuth,deleteNote)

export default router