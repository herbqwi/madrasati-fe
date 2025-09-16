import universityImage from '@/assets/university-background.jpg';
import { useTranslation } from 'react-i18next';

export default function BackgroundImage() {
  const { t } = useTranslation();
  return (
    <>
      <img
        src={universityImage}
        alt={t('common.alt.schoolImage')}
        className="absolute inset-0 h-full w-full object-cover dark:brightness-90"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_24px,_rgba(0,0,0,0.04)_25px)] bg-[length:24px_24px]" />
      <div className="absolute inset-0 bg-gradient-to-tr from-black/35 via-black/15 to-transparent dark:from-black/55 dark:via-black/35" />
    </>
  );
}
