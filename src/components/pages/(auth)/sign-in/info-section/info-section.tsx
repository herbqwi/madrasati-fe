import BackgroundImage from './testimonials-container/background-image';
import TestimonialsContainer from './testimonials-container/testimonials-container';
import { infoSection as useInfoSection } from '@/hooks/pages/(auth)/sign-in';
import { UniversityIcon } from '@/assets';
import { useTranslation } from 'react-i18next';

export default function InfoSection() {
  const infoSection = useInfoSection();
  const { t } = useTranslation();
  return (
    <div className="relative hidden xl:flex flex-[1.2] w-full items-center justify-center overflow-hidden ml-[-5px]">
      <BackgroundImage />
      <div className="absolute top-16 z-20 flex items-center justify-center">
        <img src={UniversityIcon} alt={t('common.alt.universityIcon')} className="h-20 w-auto opacity-90 dark:opacity-80 dark:brightness-90" />
      </div>
      <TestimonialsContainer infoSection={infoSection} />
    </div>
  );
}
