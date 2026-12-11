import { authUsersMock } from '@/features/auth/mocks/auth.mock';
import type { MockAuthUser } from '@/features/auth/mocks/auth.mock';
import type {
  AuthActionResultDto,
  AuthErrorCode,
  LoginRequestDto,
  LoginResponseDto,
  LoginResultDto,
  ResendVerificationRequestDto,
  RegisterRequestDto,
  RegisterResultDto,
  UserDto,
  VerifyEmailRequestDto,
} from '@/features/auth/types/auth.types';
import {
  hasValidationErrors,
  validateLoginRequest,
  validateRegisterRequest,
} from '@/features/auth/services/authValidation';
import {
  apiClient,
  getResponseMessage,
  isMockEnabled,
} from '@/shared/api/apiClient';

const authEndpoints = {
  login: '/api/Auth/login',
  register: '/api/Auth/register',
  resendVerification: '/api/Auth/resend-verification',
  verifyEmail: '/api/Auth/verify-email',
};

let authUsersStore: MockAuthUser[] = authUsersMock.map((user) => ({ ...user }));

export const isMockAuthEnabled =
  isMockEnabled('VITE_USE_MOCK_AUTH');

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function readString(
  record: Record<string, unknown>,
  camelKey: string,
  pascalKey: string,
) {
  const value = record[camelKey] ?? record[pascalKey];

  return typeof value === 'string' ? value : undefined;
}

function readNumber(
  record: Record<string, unknown>,
  camelKey: string,
  pascalKey: string,
) {
  const value = record[camelKey] ?? record[pascalKey];

  if (typeof value === 'number') {
    return value;
  }

  if (typeof value === 'string') {
    const parsedValue = Number(value);

    return Number.isNaN(parsedValue) ? undefined : parsedValue;
  }

  return undefined;
}

function readBoolean(
  record: Record<string, unknown>,
  camelKey: string,
  pascalKey: string,
) {
  const value = record[camelKey] ?? record[pascalKey];

  return typeof value === 'boolean' ? value : undefined;
}

function normalizeErrorCode(value: string | undefined) {
  return value as AuthErrorCode | undefined;
}

function readAuthErrorCode(value: unknown) {
  if (!isRecord(value)) {
    return undefined;
  }

  return normalizeErrorCode(
    readString(value, 'errorCode', 'ErrorCode') ??
      readString(value, 'code', 'Code'),
  );
}

function getLoginHttpErrorCode(status: number): AuthErrorCode {
  if (status === 401) {
    return 'INVALID_CREDENTIALS';
  }

  if (status === 429) {
    return 'RATE_LIMITED';
  }

  if (status >= 500) {
    return 'SERVER_ERROR';
  }

  return 'UNEXPECTED_ERROR';
}

function normalizeLoginResponse(value: unknown): LoginResponseDto | undefined {
  if (!isRecord(value)) {
    return undefined;
  }

  const token = readString(value, 'token', 'Token');
  const expiration = readString(value, 'expiration', 'Expiration');
  const userId = readNumber(value, 'userId', 'UserId');
  const username = readString(value, 'username', 'Username');
  const email = readString(value, 'email', 'Email');

  if (!token || !expiration || userId === undefined || !username || !email) {
    return undefined;
  }

  return {
    token,
    expiration,
    userId,
    username,
    email,
  };
}

function normalizeUser(value: unknown): UserDto | undefined {
  if (!isRecord(value)) {
    return undefined;
  }

  const id = readNumber(value, 'id', 'Id');
  const username = readString(value, 'username', 'Username');
  const email = readString(value, 'email', 'Email');
  const createdAt = readString(value, 'createdAt', 'CreatedAt');

  if (id === undefined || !username || !email || !createdAt) {
    return undefined;
  }

  return {
    id,
    username,
    email,
    createdAt,
  };
}

function normalizeLoginResult(value: unknown): LoginResultDto | undefined {
  if (!isRecord(value)) {
    return undefined;
  }

  const success = readBoolean(value, 'success', 'Success');

  if (success === undefined) {
    return undefined;
  }

  return {
    success,
    errorCode: readAuthErrorCode(value),
    message: readString(value, 'message', 'Message'),
    data: normalizeLoginResponse(value.data ?? value.Data),
  };
}

function normalizeRegisterResult(value: unknown): RegisterResultDto | undefined {
  if (!isRecord(value)) {
    return undefined;
  }

  const user = normalizeUser(value.user ?? value.User);
  const verificationEmailSent = readBoolean(
    value,
    'verificationEmailSent',
    'VerificationEmailSent',
  );
  const message = readString(value, 'message', 'Message');

  if (!user || verificationEmailSent === undefined || message === undefined) {
    return undefined;
  }

  return {
    user,
    verificationEmailSent,
    code: readString(value, 'code', 'Code') ?? null,
    message,
  };
}

function normalizeAuthActionResult(value: unknown): AuthActionResultDto | undefined {
  if (!isRecord(value)) {
    return undefined;
  }

  const success = readBoolean(value, 'success', 'Success');

  if (success === undefined) {
    return undefined;
  }

  return {
    success,
    errorCode: normalizeErrorCode(readString(value, 'errorCode', 'ErrorCode')),
    message: readString(value, 'message', 'Message'),
  };
}

function createValidationMessage<T extends object>(
  errors: T,
  fallbackMessage: string,
) {
  return Object.values(errors).filter(Boolean).join(' ') || fallbackMessage;
}

function validateLoginPayload(payload: LoginRequestDto): LoginResultDto | null {
  const errors = validateLoginRequest(payload);

  if (!hasValidationErrors(errors)) {
    return null;
  }

  return {
    success: false,
    errorCode: 'VALIDATION_ERROR',
    message: createValidationMessage(
      errors,
      'Ingresa credenciales validas para iniciar sesion.',
    ),
  };
}

function validateRegisterPayload(
  payload: RegisterRequestDto,
): string | null {
  const errors = validateRegisterRequest(payload);

  if (!hasValidationErrors(errors)) {
    return null;
  }

  return createValidationMessage(
    errors,
    'Ingresa datos validos para crear la cuenta.',
  );
}

function createMockJwt(userId: number, expiration: string) {
  const header = {
    alg: 'HS256',
    typ: 'JWT',
  };
  const payload = {
    sub: String(userId),
    exp: Math.floor(Date.parse(expiration) / 1000),
    iss: 'dixie-cards-web.mock',
  };

  return [
    btoa(JSON.stringify(header)),
    btoa(JSON.stringify(payload)),
    'mock-signature',
  ].join('.');
}

function getNextMockUserId() {
  return Math.max(0, ...authUsersStore.map((user) => user.id)) + 1;
}

function normalizeIdentifier(value: string) {
  return value.trim().toLowerCase();
}

async function simulateAuthLatency() {
  await new Promise((resolve) => {
    window.setTimeout(resolve, 450);
  });
}

async function loginWithMock(
  payload: LoginRequestDto,
): Promise<LoginResultDto> {
  await simulateAuthLatency();

  const validationError = validateLoginPayload(payload);

  if (validationError) {
    return validationError;
  }

  const normalizedIdentifier = normalizeIdentifier(payload.usernameOrEmail);
  const user = authUsersStore.find(
    (candidate) =>
      normalizeIdentifier(candidate.email) === normalizedIdentifier ||
      normalizeIdentifier(candidate.username) === normalizedIdentifier,
  );

  if (!user || user.password !== payload.password) {
    return {
      success: false,
      errorCode: 'INVALID_CREDENTIALS',
      message: 'Usuario/email o contrasena incorrectos.',
    };
  }

  if (!user.isEmailVerified) {
    return {
      success: false,
      errorCode: 'EMAIL_NOT_VERIFIED',
      message: 'Verifica tu correo antes de iniciar sesion.',
    };
  }

  if (!user.isActive) {
    return {
      success: false,
      errorCode: 'ACCOUNT_INACTIVE',
      message: 'La cuenta no esta activa.',
    };
  }

  const expiration = new Date(Date.now() + 60 * 60 * 1000).toISOString();

  return {
    success: true,
    message: 'Login exitoso.',
    data: {
      token: createMockJwt(user.id, expiration),
      expiration,
      userId: user.id,
      username: user.username,
      email: user.email,
    },
  };
}

async function registerWithMock(
  payload: RegisterRequestDto,
): Promise<RegisterResultDto> {
  await simulateAuthLatency();

  const validationError = validateRegisterPayload(payload);

  if (validationError) {
    throw new Error(validationError);
  }

  const normalizedUsername = normalizeIdentifier(payload.username);
  const normalizedEmail = normalizeIdentifier(payload.email);
  const isEmailTaken = authUsersStore.some(
    (user) => normalizeIdentifier(user.email) === normalizedEmail,
  );

  if (isEmailTaken) {
    throw new Error('Ya existe una cuenta registrada con ese email.');
  }

  const isUsernameTaken = authUsersStore.some(
    (user) => normalizeIdentifier(user.username) === normalizedUsername,
  );

  if (isUsernameTaken) {
    throw new Error('Ese username ya esta en uso.');
  }

  const createdUser: MockAuthUser = {
    id: getNextMockUserId(),
    username: payload.username.trim(),
    email: payload.email.trim().toLowerCase(),
    password: payload.password,
    isActive: true,
    isEmailVerified: true,
    createdAt: new Date().toISOString(),
  };

  authUsersStore = [...authUsersStore, createdUser];

  return {
    user: {
      id: createdUser.id,
      username: createdUser.username,
      email: createdUser.email,
      createdAt: createdUser.createdAt,
    },
    verificationEmailSent: false,
    code: null,
    message: 'Registro exitoso. Ya puedes iniciar sesion.',
  };
}

async function verifyEmailWithMock(): Promise<AuthActionResultDto> {
  await simulateAuthLatency();

  return {
    success: true,
    message: 'Email verificado.',
  };
}

async function resendVerificationWithMock(): Promise<AuthActionResultDto> {
  await simulateAuthLatency();

  return {
    success: true,
    message: 'Reenviamos el correo de verificacion.',
  };
}

async function loginWithApi(
  payload: LoginRequestDto,
): Promise<LoginResultDto> {
  const validationError = validateLoginPayload(payload);

  if (validationError) {
    return validationError;
  }

  try {
    const response = await apiClient.request(authEndpoints.login, {
      method: 'POST',
      body: payload,
      throwOnHttpError: false,
    });
    const result = normalizeLoginResult(response.data);

    if (result) {
      return response.ok
        ? result
        : {
            ...result,
            success: false,
            errorCode:
              result.errorCode ?? getLoginHttpErrorCode(response.status),
          };
    }

    const data = normalizeLoginResponse(response.data);

    if (response.ok && data) {
      return {
        success: true,
        message: 'Login exitoso.',
        data,
      };
    }

    if (!response.ok) {
      const serverMessage = getResponseMessage(response.data, '').trim();

      return {
        success: false,
        errorCode:
          readAuthErrorCode(response.data) ??
          getLoginHttpErrorCode(response.status),
        message: serverMessage || undefined,
      };
    }

    return {
      success: false,
      errorCode: 'UNEXPECTED_ERROR',
      message: 'El servidor devolvio una respuesta de login invalida.',
    };
  } catch {
    return {
      success: false,
      errorCode: 'NETWORK_ERROR',
    };
  }
}

async function registerWithApi(
  payload: RegisterRequestDto,
): Promise<RegisterResultDto> {
  const validationError = validateRegisterPayload(payload);

  if (validationError) {
    throw new Error(validationError);
  }

  try {
    const response = await apiClient.request(authEndpoints.register, {
      method: 'POST',
      body: payload,
      fallbackErrorMessage: 'No se pudo conectar con el servidor de autenticacion.',
      throwOnHttpError: false,
    });

    if (!response.ok) {
      throw new Error(
        getResponseMessage(
          response.data,
          `No se pudo completar el registro. Estado HTTP ${response.status}.`,
        ),
      );
    }

    const result = normalizeRegisterResult(response.data);

    if (!result) {
      throw new Error('El servidor devolvio una respuesta de registro invalida.');
    }

    return result;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }

    throw new Error('No se pudo conectar con el servidor de autenticacion.');
  }
}

async function verifyEmailWithApi(
  payload: VerifyEmailRequestDto,
): Promise<AuthActionResultDto> {
  try {
    const response = await apiClient.request(authEndpoints.verifyEmail, {
      method: 'POST',
      body: payload,
      throwOnHttpError: false,
    });
    const result = normalizeAuthActionResult(response.data);

    if (result) {
      return result;
    }

    return {
      success: response.ok,
      errorCode: response.ok ? undefined : 'UNEXPECTED_ERROR',
      message: response.ok
        ? 'Email verificado.'
        : `No se pudo verificar el email. Estado HTTP ${response.status}.`,
    };
  } catch {
    return {
      success: false,
      errorCode: 'UNEXPECTED_ERROR',
      message: 'No se pudo conectar con el servidor de autenticacion.',
    };
  }
}

async function resendVerificationWithApi(
  payload: ResendVerificationRequestDto,
): Promise<AuthActionResultDto> {
  try {
    const response = await apiClient.request(authEndpoints.resendVerification, {
      method: 'POST',
      body: payload,
      throwOnHttpError: false,
    });
    const result = normalizeAuthActionResult(response.data);

    if (result) {
      return result;
    }

    return {
      success: response.ok,
      errorCode: response.status === 429 ? 'RATE_LIMITED' : 'UNEXPECTED_ERROR',
      message: response.ok
        ? 'Reenviamos el correo de verificacion.'
        : `No se pudo reenviar la verificacion. Estado HTTP ${response.status}.`,
    };
  } catch {
    return {
      success: false,
      errorCode: 'UNEXPECTED_ERROR',
      message: 'No se pudo conectar con el servidor de autenticacion.',
    };
  }
}

export const authApi = {
  login(payload: LoginRequestDto) {
    return isMockAuthEnabled ? loginWithMock(payload) : loginWithApi(payload);
  },

  register(payload: RegisterRequestDto) {
    return isMockAuthEnabled
      ? registerWithMock(payload)
      : registerWithApi(payload);
  },

  verifyEmail(payload: VerifyEmailRequestDto) {
    return isMockAuthEnabled
      ? verifyEmailWithMock()
      : verifyEmailWithApi(payload);
  },

  resendVerification(payload: ResendVerificationRequestDto) {
    return isMockAuthEnabled
      ? resendVerificationWithMock()
      : resendVerificationWithApi(payload);
  },
};
