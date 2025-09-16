import { z } from 'zod';
import i18n from '@/i18n';

import { validatePalestinianId } from '@/utils/(auth)';

export const signInSchema = z.object({
  citizenshipId: z
    .string()
    .min(1, i18n.t('validation.citizenshipId.required'))
    .regex(/^\d{9}$/, i18n.t('validation.citizenshipId.digits9'))
    .refine(validatePalestinianId, {
      message: i18n.t('validation.citizenshipId.invalid')
    }),
  password: z.string().min(1, i18n.t('validation.password.required')),
  rememberMe: z.boolean().optional()
});

export type SignInForm = z.infer<typeof signInSchema>;
