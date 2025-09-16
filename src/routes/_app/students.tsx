import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

export const Route = createFileRoute('/_app/students')({
  component: RouteComponent
});

function RouteComponent() {
  const { t } = useTranslation();
  return <div>{t('pages.students.hello')}</div>;
}
