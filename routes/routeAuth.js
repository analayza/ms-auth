import express from 'express';
import { findUserController, LogoutController, loginController, recoverPasswordController, registerController } from '../controller/authController.js';

const route = express.Router();

route.post('/signup', registerController)

route.post('/login', loginController)

route.post('/recuperar-senha', recoverPasswordController)

route.post('/logout', LogoutController)

route.get('/me', findUserController)

export default route;