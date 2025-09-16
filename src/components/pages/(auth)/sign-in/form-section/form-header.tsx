import {
  HeaderIcon1,
  HeaderIcon2,
  HeaderIcon3,
  HeaderIcon4
} from '@/assets/(auth)/sign-in';
import { Alert } from '@/components/ui/alert';
import type { useSignIn } from '@/hooks/pages/(auth)/sign-in';
import { useTranslation } from 'react-i18next';

interface FormHeaderProps {
  signIn: ReturnType<typeof useSignIn>;
}

export default function FormHeader(props: FormHeaderProps) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-5 text-center">
      <div className="flex flex-col gap-2.5 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight">{t('auth.signIn.header.title')}</h1>
        <p className="text-sm text-foreground/60">{t('auth.signIn.header.subtitle')}</p>
      </div>
      <div className="flex items-center justify-center gap-7 opacity-60">
        <HeaderIcon1 />
        <HeaderIcon2 />
        <HeaderIcon3 />
        <HeaderIcon4 />
      </div>
      {props.signIn.authError.shouldRender ? (
        <Alert
          key={props.signIn.authError.key ?? undefined}
          variant="error"
          closable
          onClose={props.signIn.authError.close}
        >
          {props.signIn.authError.message}
        </Alert>
      ) : null}
    </div>
  );
}
