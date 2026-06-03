import { Router } from 'express';
import { signup, login } from '../controller/auth.controller.js';

const router = Router();

router.post('/register', signup);
router.post('/login', login);

export { router as authRouter };