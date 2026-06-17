import { Request, NextFunction, Response } from "express";
import User from '../model/userModel'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

class CustomError extends Error {
    field?: string

    constructor(message: string, field?: string) {
        super(message)
        this.field = field
    }
}

const maxAge = 3 * 24 * 60 * 60;
const createToken = (id: string)=>{
    return jwt.sign({id}, process.env.JWT_SECRET!, {
        expiresIn: maxAge
    })
}


export const signUp = async (req: Request, res: Response, next: NextFunction) => {
    const { firstName, lastName, email, password } = req.body

    try {
        const user = await User.create({ firstName, lastName, email, password })

        const token = createToken(user._id.toString())
        const userObject = user.toObject()
        const { password: _, ...userData } = userObject
        res.status(200).json({user: userData, token})
    } catch (error) {
        next(error)
    }

}

const loginUser = async (email: string, password: string) => {

    const user = await User.findOne({ email })
    if (!user) {
        throw new CustomError('Incorrect password', 'email')
    }

    const auth = await bcrypt.compare(password, user.password)
    if (!auth) {
        throw new CustomError('Incorrect password', 'password')
    }

    return user

}

export const logIn = async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body

    try {
        const user = await loginUser(email, password)
        const token = createToken(user._id.toString())
        const userObject = user.toObject()
        const { password: _, ...userData } = userObject
         res.status(200).json({user: userData, token})
         console.log('User logged in');
         
    } catch (error) {
        console.log('Not logged in');
        next(error)
    }
}