
import type { RouterOutputs } from '../trpc/client';
export interface SignInRequestBody {
  citizenshipId: string;
  password: string;
  rememberMe?: boolean;
}

export type SignInResponse = RouterOutputs['auth']['signIn'];

