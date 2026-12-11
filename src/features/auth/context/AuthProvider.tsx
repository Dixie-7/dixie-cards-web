import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { AuthContext } from '@/features/auth/context/AuthContext';
import { authApi } from '@/features/auth/api/authApi';
import { useLanguage } from '@/shared/i18n/useLanguage';
import {
  clearAuthSession,
  getStoredAuthSession,
  saveAuthSession,
} from '@/features/auth/services/authSession';
import type {
  AuthSession,
  AuthErrorCode,
  LoginRequestDto,
  ResendVerificationRequestDto,
  RegisterRequestDto,
  VerifyEmailRequestDto,
} from '@/features/auth/types/auth.types';
import type { TranslationKey } from '@/shared/i18n/translations';

interface AuthProviderProps {
  children: ReactNode;
}

function getLoginErrorTranslationKey(
  errorCode: AuthErrorCode | undefined,
): TranslationKey | undefined {
  switch (errorCode) {
    case 'INVALID_CREDENTIALS':
      return 'authInvalidCredentials';
    case 'EMAIL_NOT_VERIFIED':
      return 'authEmailNotVerified';
    case 'ACCOUNT_INACTIVE':
      return 'authAccountInactive';
    case 'RATE_LIMITED':
      return 'authRateLimited';
    case 'NETWORK_ERROR':
      return 'authConnectionError';
    case 'SERVER_ERROR':
      return 'authServerError';
    default:
      return undefined;
  }
}

function createSessionFromLoginResponse(
  data: NonNullable<Awaited<ReturnType<typeof authApi.login>>['data']>,
): AuthSession {
  return {
    token: data.token,
    expiration: data.expiration,
    user: {
      id: data.userId,
      username: data.username,
      email: data.email,
    },
  };
}

export function AuthProvider({ children }: AuthProviderProps) {
  const { language, t } = useLanguage();
  const [session, setSession] = useState<AuthSession | null>(() =>
    getStoredAuthSession(),
  );
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (credentials: LoginRequestDto) => {
    setIsLoading(true);

    try {
      const result = await authApi.login(credentials);

      if (!result.success || !result.data) {
        const errorTranslationKey = getLoginErrorTranslationKey(
          result.errorCode,
        );

        throw new Error(
          (errorTranslationKey && t(errorTranslationKey)) ||
            result.message?.trim() ||
            t('authLoginError'),
        );
      }

      const nextSession = createSessionFromLoginResponse(result.data);

      saveAuthSession(nextSession);
      setSession(nextSession);
    } finally {
      setIsLoading(false);
    }
  }, [t]);

  const register = useCallback(async (credentials: RegisterRequestDto) => {
    setIsLoading(true);

    try {
      const result = await authApi.register(credentials);

      return result;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const verifyEmail = useCallback(async (payload: VerifyEmailRequestDto) => {
    setIsLoading(true);

    try {
      const result = await authApi.verifyEmail(payload);

      if (!result.success) {
        throw new Error(
          result.message ??
            (language === 'en'
              ? 'The email could not be verified.'
              : 'No se pudo verificar el email.'),
        );
      }

      return result.message;
    } finally {
      setIsLoading(false);
    }
  }, [language]);

  const resendVerification = useCallback(
    async (payload: ResendVerificationRequestDto) => {
      setIsLoading(true);

      try {
        const result = await authApi.resendVerification(payload);

        if (!result.success) {
          throw new Error(
            result.message ??
              (language === 'en'
                ? 'The verification email could not be resent.'
                : 'No se pudo reenviar la verificacion.'),
          );
        }

        return result.message;
      } finally {
        setIsLoading(false);
      }
    },
    [language],
  );

  const logout = useCallback(() => {
    clearAuthSession();
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({
      user: session?.user ?? null,
      token: session?.token ?? null,
      isAuthenticated: Boolean(session?.token),
      isLoading,
      login,
      register,
      resendVerification,
      verifyEmail,
      logout,
    }),
    [
      isLoading,
      login,
      logout,
      register,
      resendVerification,
      session,
      verifyEmail,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
