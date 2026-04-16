import { Router } from 'express';
import { AuthController } from '../../controller/api/auth.controller';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { UserRepository } from '../../repositories/user.repository';


const router: Router = Router();

const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const authService = new AuthService(userService);
const authController = new AuthController(authService);

router.post('/register', authController.register);

export default router;