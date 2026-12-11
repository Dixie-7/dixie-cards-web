import { createContext } from 'react';
import type {
  AuthenticatedUserDto,
  LoginRequestDto,
  ResendVerificationRequestDto,
  RegisterRequestDto,
  RegisterResultDto,
  VerifyEmailRequestDto,
} from '@/features/auth/types/auth.types';

export interface AuthContextValue {
  user: AuthenticatedUserDto | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginRequestDto) => Promise<void>;
  register: (credentials: RegisterRequestDto) => Promise<RegisterResultDto>;
  resendVerification: (
    payload: ResendVerificationRequestDto,
  ) => Promise<string | undefined>;
  verifyEmail: (payload: VerifyEmailRequestDto) => Promise<string | undefined>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);
