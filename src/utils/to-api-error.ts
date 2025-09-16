import type { APIError } from '@/@types/api';
import axios from 'axios';
import i18n from '@/i18n';

export function toApiError(
  error: unknown,
  getErrorMessage?: (status?: number) => string
): APIError {
  if (axios.isAxiosError(error)) {
    const status = error.status || error.response?.status;
    const message = getErrorMessage?.(status);
    return {
      message: message || i18n.t('errors.unknown'),
      code: error.code,
      status
    };
  }
  const maybeTrpc = error as { data?: { httpStatus?: number }; message?: string; name?: string };
  if (maybeTrpc?.name === 'TRPCClientError') {
    const status = maybeTrpc.data?.httpStatus;
    const message = getErrorMessage?.(status) || maybeTrpc.message;
    return { message: message || i18n.t('errors.unknown'), status } as APIError;
  }
  if (error instanceof Error) return { message: error.message } as APIError;
  return { message: i18n.t('errors.unknown') } as APIError;
}
