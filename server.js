const router = require('./router');
const express = require('express');
const app = express();  
app.use(express.json());
app.use('/api', router );
require('dotenv').config();
const port = process.env.PORT
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});