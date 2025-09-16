import type { APIResult } from '@/@types/api';

import { trpc } from '../trpc/client';
import { getSignInErrorMessage } from './errors';
import type { SignInResponse } from './types';
import { err, ok, toApiError } from '@/utils';

export async function signInFn(
  citizenshipId: string,
  password: string,
  rememberMe?: boolean
): Promise<APIResult<SignInResponse>> {
  try {
    const data = await trpc.auth.signIn.mutate({
      citizenshipId,
      password,
      rememberMe
    });
    return ok(data);
  } catch (e: unknown) {
    return err(toApiError(e, getSignInErrorMessage));
  }
}
