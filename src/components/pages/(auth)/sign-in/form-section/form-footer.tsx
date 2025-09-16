import { Button } from '@/components/ui/button';
import type { useSignIn } from '@/hooks/pages/(auth)/sign-in';
import { useTranslation } from 'react-i18next';

interface FormFooterProps {
  signIn: ReturnType<typeof useSignIn>;
}

export default function FormFooter(props: FormFooterProps) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-4">
      <Button
        type="submit"
        size="xxl"
        className="w-full rounded-xl h-12"
        disabled={props.signIn.signInMutation.isPending}
      >
        {props.signIn.signInMutation.isPending
          ? t('auth.signIn.form.submit.loading')
          : t('auth.signIn.form.submit.label')}
      </Button>

      <div className="text-center pt-1.5">
        <p className="text-sm text-foreground/60 inline-flex items-center justify-center gap-1">
          <span>{t('auth.signIn.help.question')}</span>
          <button
            type="button"
            className="text-foreground hover:underline font-medium"
          >
            {t('auth.signIn.help.contactAdmin')}
          </button>
        </p>
      </div>
    </div>
  );
}
