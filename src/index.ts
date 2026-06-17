import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import mongoose from 'mongoose'
import {errHandler} from './middleware/errorHandler'
import userRouter from './routes/userRoutes'
import noteRouter from './routes/noteRouter'

dotenv.config()

const app = express()

app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGO_DB!).then(() => {
    console.log('Connected to DataBase successfully');

}).catch((err) => {
    console.log('Error connection to database', err);

})


const port = process.env.PORT 



app.use('/api/users', userRouter)
app.use('/api/notes', noteRouter)



app.use(errHandler)

app.listen(port, (err) => {
    if (err) {
        console.log('error connecting to server', err);

    } else {
        console.log(`Server connected successfully on port ${port}`);

    }
})