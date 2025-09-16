import type { Result } from '@/utils';

export interface APIError {
  message: string;
  code?: string;
  status?: number;
}

export type APIResult<T> = Result<T, APIError>;
