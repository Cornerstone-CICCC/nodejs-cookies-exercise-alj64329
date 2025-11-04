"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../middleware/auth.middleware");
//In-memory user database
const admin = {
    id: 1,
    username: 'admin',
    password: 'admin12345'
};
const users = [];
users.push(admin);
const pageRouter = (0, express_1.Router)();
// Home -GET/
pageRouter.get('/', (req, res) => {
    res.status(200).render('index', {
        pageTitle: "Home"
    });
});
/**
 * Login route
 *
 * @route GET /login
 */
pageRouter.get('/login', auth_middleware_1.isLoggedOut, (req, res) => {
    res.status(200).render('login', { pageTitle: "Log in" });
});
/**
 * Login route
 *
 * @route POST /login
 */
pageRouter.post('/login', (req, res) => {
    const { username, password } = req.body;
    const found = users.find(u => u.username === username && u.password === password);
    if (!found) {
        res.status(301).redirect('/login');
        return;
    }
    res.cookie('isLoggedIn', true, {
        httpOnly: true, // only server can access cookie
        signed: true, // place cookie inside req.signedCookies
        maxAge: 30 * 60 * 1000
    });
    res.cookie('username', username, {
        httpOnly: true, // only server can access cookie
        maxAge: 30 * 60 * 1000
    });
    res.status(301).redirect('/profile');
});
/**
 * Profile route
 *
 * @route GET /profile
 */
pageRouter.get('/profile', auth_middleware_1.checkAuth, (req, res) => {
    const { username } = req.cookies;
    res.status(200).render('profile', { pageTitle: "Profile", username: username });
});
/**
 * Logout route
 *
 * @route GET /logout
 */
pageRouter.get('/logout', (req, res) => {
    res.clearCookie('isLoggedIn');
    res.clearCookie('username');
    res.status(301).redirect('/login');
});
exports.default = pageRouter;
