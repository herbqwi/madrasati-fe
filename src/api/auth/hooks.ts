import { type UseMutationOptions, useMutation } from '@tanstack/react-query';

import { authKeys } from './keys';
import { signInFn } from './requests';
import type { SignInRequestBody, SignInResponse } from './types';
import type { APIResult } from '@/@types/api';

export const auth = {
  useSignIn: (
    options?: Omit<
      UseMutationOptions<APIResult<SignInResponse>, unknown, SignInRequestBody>,
      'mutationFn' | 'mutationKey'
    >
  ) => {
    return useMutation({
      mutationKey: authKeys.signIn,
      mutationFn: async (variables) => {
        const result = await signInFn(
          variables.citizenshipId,
          variables.password,
          variables.rememberMe
        );
        return result;
      },
      ...options
    });
  }
};
