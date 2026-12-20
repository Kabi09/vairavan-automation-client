import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import LegalPageLayout from '../../components/legal/LegalPageLayout';
import {
  LEGAL_META,
  LEGAL_ROUTE_NAMES,
  openExternalUrl,
} from '../../constants/legalConfig';
import { COLORS, SPACING, RADIUS } from '../../constants/theme';

/**
 * VairaWorks Support & Contact Information Screen (/support)
 * Static informational guide — intentionally contains NO submission forms or ticket systems.
 */
export const SupportScreen = ({ navigation }) => {
  const renderDeveloperLinkCard = () => (
    <TouchableOpacity
      style={styles.actionCard}
      onPress={() => openExternalUrl(LEGAL_META.developerWebsite)}
      activeOpacity={0.75}
      accessibilityRole={Platform.OS === 'web' ? 'link' : 'button'}
      accessibilityLabel={`Visit ${LEGAL_META.developerName} website`}
    >
      <View style={styles.actionIconWrap}>
        <Ionicons name="globe-outline" size={20} color={COLORS.primary} />
      </View>
      <View style={styles.actionTextWrap}>
        <Text style={styles.actionTitle}>{LEGAL_META.developerName}</Text>
        <Text style={styles.actionSubtitle}>
          Visit {LEGAL_META.developerWebsite} for developer & technical support
        </Text>
      </View>
      <Ionicons name="open-outline" size={18} color={COLORS.primary} />
    </TouchableOpacity>
  );

  const sections = [
    {
      id: 'app-overview',
      title: 'Application Overview',
      icon: 'apps-outline',
      paragraphs: [
        `${LEGAL_META.appName} is the field-service duty management, attendance, leave approval, expense tracking, and document-sharing application used by ${LEGAL_META.organizationName}.`,
      ],
      bullets: [
        { label: 'Application Name', text: LEGAL_META.appName },
        { label: 'Organization', text: LEGAL_META.organizationName },
        { label: 'Developer', text: LEGAL_META.developerName },
        { label: 'Developer Website', text: LEGAL_META.developerWebsite },
        { label: 'Supported Platforms', text: 'Android, iOS, and Web (PWA)' },
      ],
    },
    {
      id: 'organization-admin-support',
      title: 'Contact Your Organization Administrator',
      icon: 'people-outline',
      paragraphs: [
        `For day-to-day workforce and account administration, please contact your authorized administrator at ${LEGAL_META.organizationName}. Your administrator handles:`,
      ],
      bullets: [
        'Creating new employee accounts and assigning roles.',
        'Resetting forgotten passwords and reactivating or deactivating accounts.',
        'Updating joining dates and annual Casual Leave allowances.',
        'Reviewing duty reports, approving/rejecting leave requests, and resolving attendance queries.',
        'Updating company/client directories and editing submitted expense claim details.',
        'Verifying account and personal data deletion requests.',
      ],
    },
    {
      id: 'developer-support',
      title: 'Developer & Technical Support',
      icon: 'construct-outline',
      paragraphs: [
        `For application bugs, unexpected crashes, Google Play Store inquiries, privacy policy questions, or technical assistance, contact ${LEGAL_META.developerName} through the official developer website below.`,
        'When reaching out, please describe your device model, operating system (Android/iOS/Web), the screen where the issue occurred, and any error message displayed.',
      ],
      renderExtra: renderDeveloperLinkCard,
    },
    {
      id: 'self-service-troubleshooting',
      title: 'Common Self-Service Troubleshooting',
      icon: 'build-outline',
      bullets: [
        {
          label: 'Change Password',
          text: 'Sign in and open Profile → Security & Settings → Change Password.',
        },
        {
          label: 'Update Profile or Photo',
          text: 'Open Profile → tap Edit to update your name, email, 10-digit phone number, date of birth, or location. Tap your profile avatar to upload a new photo.',
        },
        {
          label: 'Forgot Password / Locked Account',
          text: 'Contact your organization administrator to reset your password or verify your account status is Active.',
        },
        {
          label: 'GPS, Camera, Storage, or Notification Issues',
          text: 'Check your Android/iOS device Settings → Apps → VairaWorks → Permissions, and ensure Location (while using the app), Camera, Photos/Storage, and Notifications are enabled as needed.',
        },
        {
          label: 'Connectivity & Offline Mode',
          text: 'An active internet connection is required to submit check-ins, duty reports, expense claims, leave requests, and receive live notifications. Unsaved duty and expense form drafts are stored locally on your device.',
        },
        {
          label: 'Web / PWA Updates',
          text: 'On Web, refresh the browser tab if you do not see the latest screens or updates.',
        },
      ],
    },
    {
      id: 'legal-resources',
      title: 'Legal & Compliance Resources',
      icon: 'shield-checkmark-outline',
      paragraphs: [
        'Use the links below to review our Privacy Policy, Terms & Conditions, and Account & Data Deletion Policy at any time — with or without signing in.',
      ],
      renderExtra: () => (
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation?.navigate?.(LEGAL_ROUTE_NAMES.PRIVACY_POLICY)}
          activeOpacity={0.75}
          accessibilityRole={Platform.OS === 'web' ? 'link' : 'button'}
        >
          <View style={styles.actionIconWrap}>
            <Ionicons name="shield-checkmark-outline" size={20} color={COLORS.primary} />
          </View>
          <View style={styles.actionTextWrap}>
            <Text style={styles.actionTitle}>Privacy Policy</Text>
            <Text style={styles.actionSubtitle}>
              Read full details on data collection, permissions, storage, and user rights
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
        </TouchableOpacity>
      ),
    },
  ];

  return (
    <LegalPageLayout
      routeName={LEGAL_ROUTE_NAMES.SUPPORT}
      badgeLabel="SUPPORT"
      title="Support & Contact"
      subtitle={`Get help with ${LEGAL_META.appName}, manage common issues, or reach your administrator or developer.`}
      heroIcon="help-circle-outline"
      sections={sections}
      navigation={navigation}
    />
  );
};

const styles = StyleSheet.create({
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  actionIconWrap: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.primarySubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionTextWrap: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  actionSubtitle: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    marginTop: 2,
    lineHeight: 17,
  },
});

export default SupportScreen;
