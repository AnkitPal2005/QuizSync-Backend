import type { Request, Response } from 'express';
import { registerSchema, type RegisterBody } from '../../schemas/auth';
import { ConflictError, AppError } from '../../errors/app-error';
import { sendError, sendSuccess } from '../../utils/response';
import { AuthService } from '../../services/auth.service';

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  register = async (req: Request<{}, {}, RegisterBody>, res: Response) => {
    try {
      const parsed = registerSchema.safeParse(req.body);

      if (!parsed.success) {
        return sendError(res, 'Validation failed', 400, parsed.error.flatten());
      }

      const user = await this.authService.register(parsed.data);

      return sendSuccess(res, 'User registered successfully', user, 201);
    } catch (error) {
      if (error instanceof ConflictError) {
        return sendError(res, error.message, error.statusCode);
      }

      if (error instanceof AppError) {
        return sendError(res, error.message, error.statusCode);
      }

      return sendError(res, 'Server error');
    }
  };
}