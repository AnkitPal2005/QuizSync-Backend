import { bcryptPass } from '../libs/encryption';
import type { RegisterBody } from '../schemas/auth';
import { UserService } from './user.service';

export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly hashPassword = bcryptPass
  ) {}

  async register(input: RegisterBody) {
    const { password, lastName, ...userData } = input;
    const hashedPassword = await this.hashPassword(password);

    return this.userService.createUser({
      ...userData,
      lastName: lastName ?? null,
      password: hashedPassword,
    });
  }
}