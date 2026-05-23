const app = require('./src/app')
const dotenv = require('dotenv')


dotenv.config()

const PORT = process.env.PORT | 8000;


 //start the server
app.listen(PORT, () => {
    console.log(`Hello from the server: Server is running on port ${PORT}`);
})