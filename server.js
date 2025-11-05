const express = require('express');
const app = express();
const userRoutes = require('./routes/user');
const PORT = process.env.PORT || 3000;
const bcrypt = require('bcrypt');
const session = require('express-session');
const nocache = require('nocache');
const hbs = require('hbs');
const path = require('path');

app.use(nocache());

const userSession = session({
  name: 'user.sid',
  secret: "mysecretkey",
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
});

app.use(userSession);

app.use(express.json());
app.use('/', userRoutes);

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'))

app.use(express.urlencoded({ extended: true }));



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});