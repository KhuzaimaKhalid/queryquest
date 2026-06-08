const express = require('express')
const cors = require('cors')
require('dotenv').config()
const { connectDB } = require('./config/connectdb')
const userRoutes = require('./routes/userRoutes')
const roleRoutes = require('./routes/roleRoutes');


const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT

connectDB()


app.get('/', (req, res) => {
    res.send('welcome')
})

app.use('/api/user', userRoutes)
app.use('/api/role', roleRoutes);


app.listen(PORT, () =>{
    console.log(`Listening on ${PORT}`)
    
})