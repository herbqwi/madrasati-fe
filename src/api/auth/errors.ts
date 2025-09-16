import i18n from '@/i18n';

export function getSignInErrorMessage(status?: number) {
  switch (status) {
    case 401:
      return i18n.t('errors.auth.invalidCredentials');
    case 403:
      return i18n.t('errors.auth.forbidden');
    case 429:
      return i18n.t('errors.rateLimited');
    case 500:
      return i18n.t('errors.server');
    default:
      return i18n.t('errors.requestFailed');
  }
}
