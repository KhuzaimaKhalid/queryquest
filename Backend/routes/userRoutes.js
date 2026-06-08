const express = require('express')

const { Signup, login, loginAdmin, getAllUsers, getUserById,} = require('../controllers/userController')
const router = express.Router()

router.post('/Signup', Signup)
.post('/login', login)
.post('/loginAdmin', loginAdmin)
.get('/getAllUsers',getAllUsers)
router.get('/getUserById/:id', getUserById)

module.exports = router