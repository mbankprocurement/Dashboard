import { z } from 'zod';

export const SignupFormSchema = z.object({
  username: z.string({ message: 'Please enter a valid username.' }).trim(),
  password: z
    .string({ message: 'Password required!' })
    // .min(8, { message: 'Be at least 8 characters long' })
    .trim(),
});

export type FormState =
  | {
      errors?: {
        email?: string[];
        password?: string[];
      };
      message?: string;
    }
  | undefined;
