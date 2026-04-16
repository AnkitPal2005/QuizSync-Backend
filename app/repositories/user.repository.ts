import prisma from '../config/prisma';
import { ConflictError } from '../errors/app-error';

export type CreateUserInput = {
  email: string;
  password: string;
  firstName: string;
  lastName?: string | null;
  role: 'ADMIN' | 'TEACHER' | 'STUDENT';
};

const userSelect = {
  id: true,
  email: true,
  firstName: true,
  lastName: true,
  role: true,
  createdAt: true,
  updatedAt: true,
} as const;

export class UserRepository {
  constructor(private readonly database = prisma) {}

  async create(input: CreateUserInput) {
    try {
      return await this.database.user.create({
        data: {
          ...input,
          lastName: input.lastName ?? null,
        },
        select: userSelect,
      });
    } catch (error) {
      if (error instanceof Error && 'code' in error && (error as { code?: string }).code === 'P2002') {
        throw new ConflictError('Email already exists');
      }

      throw error;
    }
  }
}