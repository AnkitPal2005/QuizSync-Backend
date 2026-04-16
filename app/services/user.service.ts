import type { CreateUserInput } from '../repositories/user.repository';
import { UserRepository } from '../repositories/user.repository';

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async createUser(input: CreateUserInput) {
    return this.userRepository.create(input);
  }
}