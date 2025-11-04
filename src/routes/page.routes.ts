import { Router, Response, Request } from "express"
import { checkAuth, isLoggedOut } from "../middleware/auth.middleware"
import { User } from "../types/user"

//In-memory user database
const admin :User ={
    id:1,
    username:'admin',
    password:'admin12345'
}
const users:User[]= []

users.push(admin)

const pageRouter = Router()

// Home -GET/
pageRouter.get('/',(req:Request,res:Response)=>{
    res.status(200).render('index',{
        pageTitle:"Home"
    })
})

/**
 * Login route
 * 
 * @route GET /login
 */
pageRouter.get('/login', isLoggedOut, (req: Request, res: Response) => {
  res.status(200).render('login',{pageTitle:"Log in"})
})
/**
 * Login route
 * 
 * @route POST /login
 */
pageRouter.post('/login', (
    req:Request<{},{},Omit<User,'id'>>,
    res: Response
) => {
    const {username, password} = req.body

    const found = users.find(u=> u.username === username && u.password === password)

    if(!found){
        res.status(301).redirect('/login')
        return
    }
    
    res.cookie('isLoggedIn', true, {
        httpOnly: true, // only server can access cookie
        signed: true, // place cookie inside req.signedCookies
        maxAge: 30 *60*1000
    })
    res.cookie('username', username,{
        httpOnly: true, // only server can access cookie
        maxAge: 30 *60*1000
    })
  res.status(301).redirect('/profile')
})
/**
 * Profile route
 * 
 * @route GET /profile
 */
pageRouter.get('/profile', checkAuth, (req: Request, res: Response) => {
    const {username} =req.cookies
  res.status(200).render('profile',{pageTitle:"Profile",username: username})
})

/**
 * Logout route
 * 
 * @route GET /logout
 */
pageRouter.get('/logout', (req: Request, res: Response) => {
  res.clearCookie('isLoggedIn')
  res.clearCookie('username')
  res.status(301).redirect('/login')
})

export default pageRouter