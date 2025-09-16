import ThemeToggleButton from '@/components/core/app-header/theme-toggle-button';
import LanguageChangerMenu from '@/components/core/app-header/language-changer-menu';
import { FormSection, InfoSection } from '@/components/pages/(auth)/sign-in';
import { useSignIn } from '@/hooks/pages/(auth)/sign-in';

export default function SignInPage() {
  const signIn = useSignIn();

  return (
    <div className="relative flex min-h-dvh bg-base-background w-full flex-col xl:flex-row">
      <div className="absolute top-4 left-4 z-1 flex items-center gap-1.5">
        <ThemeToggleButton />
        <LanguageChangerMenu iconSize={14} />
      </div>
      <InfoSection />
      <FormSection signIn={signIn} />
    </div>
  );
}
