import express from 'express';
import cookieParser from 'cookie-parser';

const app = express();
const port = 3000;


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

app.use(cookieParser());

app.get('/setCookie', (req, res) => {
    res.cookie("Cookie", "Una cookie", { maxAge: 20000}).send("Cookie creada!");
});

app.get("/getCookie", (req, res) => {
    res.send(req.cookies);
});

app.get("/deleteCookie", (req, res) => {
    res.clearCookie("Cookie").send("Cookie eliminada!");
})

app.get("/setSignedCookies", (req, res) => {
    res.cookie("CookieFirmada", "Una cookie firmada", { maxAge: 20000, signed: true }).send("Cookie firmada creada!");
})

app.get("/getSignedCookies", (req, res) => {
    res.send(req.signedCookies);
})
