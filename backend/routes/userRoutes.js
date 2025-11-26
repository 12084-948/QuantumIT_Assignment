import express from 'express';
import {  fetchUser, loginUser, registerUser } from '../controllers/userController.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/users', fetchUser);


export default router;
