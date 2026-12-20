import { Linking, Platform } from 'react-native';
import { APP_CONFIG } from './config';

/**
 * Shared legal & compliance metadata, route constants, and safe external link helper.
 * Domain-independent: contains no client-specific frontend/backend domains or URLs.
 */
export const LEGAL_META = {
  appName: APP_CONFIG.APP_NAME,
  organizationName: APP_CONFIG.COMPANY_NAME,
  developerName: 'AMEYY DIGITAL SERVICES',
  developerWebsite: 'https://ameyy.in',
  androidPackage: 'com.vairavan.dutymanagement',
  effectiveDate: 'December 20, 2026',
  lastUpdated: 'December 20, 2026',
};

export const LEGAL_ROUTE_NAMES = {
  PRIVACY_POLICY: 'PrivacyPolicy',
  TERMS: 'Terms',
  DELETE_ACCOUNT: 'DeleteAccount',
  SUPPORT: 'Support',
};

export const LEGAL_PATHS = {
  [LEGAL_ROUTE_NAMES.PRIVACY_POLICY]: '/privacy-policy',
  [LEGAL_ROUTE_NAMES.TERMS]: '/terms',
  [LEGAL_ROUTE_NAMES.DELETE_ACCOUNT]: '/delete-account',
  [LEGAL_ROUTE_NAMES.SUPPORT]: '/support',
};

export const PATH_TO_LEGAL_ROUTE = {
  '/privacy-policy': LEGAL_ROUTE_NAMES.PRIVACY_POLICY,
  '/terms': LEGAL_ROUTE_NAMES.TERMS,
  '/delete-account': LEGAL_ROUTE_NAMES.DELETE_ACCOUNT,
  '/support': LEGAL_ROUTE_NAMES.SUPPORT,
};

export const LEGAL_PAGES_LIST = [
  {
    routeName: LEGAL_ROUTE_NAMES.PRIVACY_POLICY,
    path: LEGAL_PATHS[LEGAL_ROUTE_NAMES.PRIVACY_POLICY],
    title: 'Privacy Policy',
    shortTitle: 'Privacy Policy',
    icon: 'shield-checkmark-outline',
    description: 'How VairaWorks collects, uses, stores, and protects data.',
  },
  {
    routeName: LEGAL_ROUTE_NAMES.TERMS,
    path: LEGAL_PATHS[LEGAL_ROUTE_NAMES.TERMS],
    title: 'Terms & Conditions',
    shortTitle: 'Terms',
    icon: 'document-text-outline',
    description: 'Rules for authorized use, accounts, and responsibilities.',
  },
  {
    routeName: LEGAL_ROUTE_NAMES.DELETE_ACCOUNT,
    path: LEGAL_PATHS[LEGAL_ROUTE_NAMES.DELETE_ACCOUNT],
    title: 'Account & Data Deletion',
    shortTitle: 'Delete Account',
    icon: 'trash-outline',
    description: 'How to request account deactivation or data removal.',
  },
  {
    routeName: LEGAL_ROUTE_NAMES.SUPPORT,
    path: LEGAL_PATHS[LEGAL_ROUTE_NAMES.SUPPORT],
    title: 'Support & Contact',
    shortTitle: 'Support',
    icon: 'help-circle-outline',
    description: 'Admin, developer support, and troubleshooting guidance.',
  },
];

/**
 * Safely open an external HTTPS URL across Web, Android, and iOS.
 */
export const openExternalUrl = async (url) => {
  if (!url) return;
  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      await Linking.openURL(url);
    }
  } catch (err) {
    console.warn('[LegalConfig] Failed to open external URL:', err?.message || err);
  }
};

export default {
  LEGAL_META,
  LEGAL_ROUTE_NAMES,
  LEGAL_PATHS,
  PATH_TO_LEGAL_ROUTE,
  LEGAL_PAGES_LIST,
  openExternalUrl,
};
