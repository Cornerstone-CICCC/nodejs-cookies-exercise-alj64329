import express, {NextFunction, Response, Request} from 'express'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import path from'path'
import pageRouter from './routes/page.routes'
dotenv.config()

const app = express()

app.set('view engine', 'EJS')
app.set('views', path.join(__dirname, '../src/views'))

app.use(cookieParser(process.env.COOKIE_SECRET_KEY))
app.use(express.urlencoded({ extended: true })) // Allow form submission
app.use('/', pageRouter)

//Fallback
app.use((req:Request, res:Response, next:NextFunction)=>{
    res.status(404).send("Page not Found")
})

//start server
const PORT = process.env.PORT
if(!PORT){
    throw new Error("Missing port")
}

app.listen(PORT, ()=>{
    console.log(`Serevr is running on http://localhost:${PORT}`)
})