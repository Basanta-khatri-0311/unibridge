const express = require('express');


const app = express();

const PORT = 5500;


//basic route: health check
app.get('/', (req, res) => {
    res.send({ message: "Hello from the health route" })
})



// Start the server
app.listen(PORT, () => {
    console.log(`Hello from the server: Server is running on port ${PORT}`);
})