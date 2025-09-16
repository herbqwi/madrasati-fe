import { IdCard, Lock } from 'lucide-react';

import { PasswordInput } from '@/components/common';
import { Checkbox } from '@/components/ui/checkbox';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import type { useSignIn } from '@/hooks/pages/(auth)/sign-in';
import { useTranslation } from 'react-i18next';

interface FormContentProps {
  signIn: ReturnType<typeof useSignIn>;
}

export default function FormContent(props: FormContentProps) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4">
        <FormField
          control={props.signIn.form.control}
          name="citizenshipId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('auth.signIn.form.citizenshipId.label')}</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  inputMode="numeric"
                  autoFocus
                  placeholder={t('auth.signIn.form.citizenshipId.placeholder')}
                  maxLength={9}
                  forceRtl={true}
                  icon={IdCard}
                  iconAriaLabel={t('auth.signIn.form.citizenshipId.ariaLabel')}
                  {...field}
                  disabled={props.signIn.signInMutation.isPending}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={props.signIn.form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('auth.signIn.form.password.label')}</FormLabel>
              <FormControl>
                <PasswordInput
                  icon={Lock}
                  iconAriaLabel={t('auth.signIn.form.password.ariaLabel')}
                  placeholder={t('auth.signIn.form.password.placeholder')}
                  {...field}
                  disabled={props.signIn.signInMutation.isPending}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={props.signIn.form.control}
          name="rememberMe"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center gap-2.5 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <FormLabel className="text-sm text-foreground/60">
                {t('auth.signIn.form.rememberMe', { days: 30 })}
              </FormLabel>
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
