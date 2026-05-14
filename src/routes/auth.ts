import {Router} from 'express';
import * as authController from '../controllers/authController';

const router = Router();

//POST /api/auth/register - Registro de usuario
router.post('/register', authController.register);

//POST /api/auth/login - Inicio de sesión
router.post('/login', authController.Login);

export default router;