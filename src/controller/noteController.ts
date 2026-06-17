import { Response, NextFunction } from 'express'
import Note from '../model/noteModel'
import { AuthRequest } from '../@types/AuthRequest';

export const getnotes = async (req: AuthRequest, res: Response, next: NextFunction) => {

    try {
          if (!req.user) {
            res.status(401).json({ message: 'Login to make this request' })
            return
        }
        const userId = req.user.id

        if (!userId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const note = await Note.find({ userId })
        if (!note || note.length === 0) {
            return res.status(200).json([])
        }

        return res.status(200).json(note)

    } catch (error) {
        return next(error)
    }
}

export const getSingleNote = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const id = req.params.id
      if (!req.user) {
            res.status(401).json({ message: 'Login to make this request' })
            return
        }
    const userId = req.user.id
    try {
        const note = await Note.findById(id)
        if (!note) {
            res.status(404).json({ message: 'Note is not found' })
            return
        }
        if (note.userId.toString() === userId) {
            res.status(200).json(note)
            return
        } else {
            res.status(403).json({ message: 'Access denied. This note does not belong to you.' });
            return;
        }

    } catch (error) {
        next(error)
    }
}

export const postNote = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const { title, content } = req.body
      if (!req.user) {
            res.status(401).json({ message: 'Login to make this request' })
            return
        }
    const userId = req.user.id

    try {
        const note = await Note.create({ title, content, userId })
        res.status(201).json(note)
        return
    } catch (error) {
        next(error)
    }
}

export const updateNote = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const { title, content } = req.body
      if (!req.user) {
            res.status(401).json({ message: 'Login to make this request' })
            return
        }
    const id = req.params.id
    const userId = req.user.id

    try {
        const note = await Note.findOneAndUpdate({ _id: id, userId }, { title, content }, { new: true })

        if (!note) {
            res.status(404).json({ message: 'Note not found or access denied' });
            return;
        }
        res.status(200).json(note)
        return
    } catch (error) {
        next(error)
    }
}

export const deleteNote = async (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
            res.status(401).json({ message: 'Login to make this request' })
            return
        }
    const userId = req.user.id
    const id = req.params.id

    try {
        const note = await Note.findOneAndDelete({ _id: id, userId })
        if (!note) {
            res.status(404).json({ message: 'Note not found or access denied' })
            return
        }
        res.status(200).json({ message: 'Note deleted successfully' });
    } catch (error) {
        next(error)
    }
}