const express = require('express');
const app = express();
const userRoutes = require('./routes/user');
const PORT = process.env.PORT || 3000;
const bcrypt = require('bcrypt');

app.use(express.json());
app.use('/user', userRoutes);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});