const express = require('express');
const cors = require('cors')

const app = express();


//midlewares
app.use(cors());
app.use(express.json());


//routes
app.get('/api/health')


//export of the app instance
module.exports = app;