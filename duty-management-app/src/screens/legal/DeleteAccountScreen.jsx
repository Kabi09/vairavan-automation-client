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
 * VairaWorks Account & Data Deletion Policy Screen (/delete-account)
 * Static informational guide — intentionally contains NO submission forms or deletion APIs.
 */
export const DeleteAccountScreen = ({ navigation }) => {
  const renderDeveloperLinkCard = () => (
    <TouchableOpacity
      style={styles.actionCard}
      onPress={() => openExternalUrl(LEGAL_META.developerWebsite)}
      activeOpacity={0.75}
      accessibilityRole={Platform.OS === 'web' ? 'link' : 'button'}
      accessibilityLabel={`Contact ${LEGAL_META.developerName} via website`}
    >
      <View style={styles.actionIconWrap}>
        <Ionicons name="globe-outline" size={20} color={COLORS.primary} />
      </View>
      <View style={styles.actionTextWrap}>
        <Text style={styles.actionTitle}>{LEGAL_META.developerName}</Text>
        <Text style={styles.actionSubtitle}>{LEGAL_META.developerWebsite}</Text>
      </View>
      <Ionicons name="open-outline" size={18} color={COLORS.primary} />
    </TouchableOpacity>
  );

  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      icon: 'information-circle-outline',
      paragraphs: [
        `This page explains how authorized users of ${LEGAL_META.appName} can request account deactivation and deletion of personal data associated with their account.`,
        `${LEGAL_META.appName} is an organization-managed workforce and field-service application operated for ${LEGAL_META.organizationName} and developed by ${LEGAL_META.developerName}.`,
      ],
      callout: {
        type: 'warning',
        title: 'No Automated In-App Self-Delete',
        text: 'VairaWorks does not currently include an automated self-service account deletion button or in-app deletion form. All account and data deletion requests are handled through your organization administrator or the developer contact channel below.',
      },
    },
    {
      id: 'how-accounts-managed',
      title: 'How Accounts Are Managed',
      icon: 'business-outline',
      paragraphs: [
        'Public self-registration is disabled in VairaWorks. Employee and administrator accounts are provisioned, updated, and deactivated solely by authorized administrators at your organization.',
        'Because accounts are linked to employment records, service duties, and financial expense logs, account removal requires administrative verification to prevent accidental loss of business records or unauthorized requests.',
      ],
    },
    {
      id: 'how-to-request',
      title: 'How to Request Account and Data Deletion',
      icon: 'list-outline',
      paragraphs: [
        'To request deactivation of your account and/or deletion of personal profile data, use one of the existing working channels below:',
      ],
      bullets: [
        {
          label: 'Option 1 — Organization Administrator (Recommended)',
          text: `Contact your authorized administrator at ${LEGAL_META.organizationName} directly and request account deactivation or deletion of your ${LEGAL_META.appName} profile.`,
        },
        {
          label: 'Option 2 — Developer Contact Channel',
          text: `Visit ${LEGAL_META.developerWebsite} (${LEGAL_META.developerName}) to submit an inquiry regarding your ${LEGAL_META.appName} account or personal data deletion request.`,
        },
        {
          label: 'Information to Include for Verification',
          text: 'Provide your Full Name, Employee ID, registered email address or 10-digit mobile number, and specify whether you are requesting full account removal or removal of specific personal profile information.',
        },
      ],
      renderExtra: renderDeveloperLinkCard,
    },
    {
      id: 'data-deleted',
      title: 'Information Deleted or Removed',
      icon: 'trash-outline',
      paragraphs: [
        'Once your request is verified and approved, the following account access items and personal data are removed or revoked:',
      ],
      bullets: [
        {
          label: 'Account Access & Credentials',
          text: 'Login access is revoked immediately upon deactivation, and active session refresh tokens are invalidated.',
        },
        {
          label: 'Push Notification Tokens',
          text: 'Registered mobile push notification tokens (FCM / Expo) are unlinked from your user profile.',
        },
        {
          label: 'Personal Profile Details',
          text: 'Editable personal details such as your profile photo (avatar), personal phone number, date of birth, and personal location may be deleted upon verified request in accordance with organization policy.',
        },
        {
          label: 'Device-Local Data (Immediate)',
          text: 'Signing out removes stored login tokens on your device. Uninstalling the app or clearing browser/app storage removes cached offline assets and any unsaved duty or expense drafts.',
        },
      ],
    },
    {
      id: 'data-retained',
      title: 'Information That May Be Retained',
      icon: 'archive-outline',
      paragraphs: [
        `Because ${LEGAL_META.appName} records business operations for ${LEGAL_META.organizationName}, certain organization-owned records associated with past work cannot always be permanently erased and may be retained for operational, audit, or legal compliance purposes:`,
      ],
      bullets: [
        'Historical field service work/duty reports (including machine details, work descriptions, and check-in/check-out records).',
        'Customer service verification records, including customer digital signatures and service site proof photos.',
        'Attendance calendars, leave history, and Sunday Comp-Off records required for payroll or HR compliance.',
        'Submitted and approved expense claims and proof receipts required for accounting and tax records.',
        'Shared organizational documents uploaded for team operations and administrative review audit trails.',
      ],
    },
    {
      id: 'verification-process',
      title: 'Verification and Processing',
      icon: 'shield-checkmark-outline',
      paragraphs: [
        `For security purposes, requests sent to ${LEGAL_META.developerName} are coordinated with the authorized administrator of ${LEGAL_META.organizationName} to confirm the requester's identity and verify employment/record-retention obligations.`,
        'Once confirmed, account access is revoked and eligible personal data is removed as promptly as practicable.',
      ],
    },
    {
      id: 'support-links',
      title: 'Need Additional Assistance?',
      icon: 'help-circle-outline',
      paragraphs: [
        `For general assistance using ${LEGAL_META.appName}, visit our Support & Contact page or review our Privacy Policy and Terms & Conditions linked below.`,
      ],
      renderExtra: () => (
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation?.navigate?.(LEGAL_ROUTE_NAMES.SUPPORT)}
          activeOpacity={0.75}
          accessibilityRole={Platform.OS === 'web' ? 'link' : 'button'}
        >
          <View style={styles.actionIconWrap}>
            <Ionicons name="help-circle-outline" size={20} color={COLORS.primary} />
          </View>
          <View style={styles.actionTextWrap}>
            <Text style={styles.actionTitle}>Support & Contact Information</Text>
            <Text style={styles.actionSubtitle}>
              View administrator, developer contact, and troubleshooting guidance
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
        </TouchableOpacity>
      ),
    },
  ];

  return (
    <LegalPageLayout
      routeName={LEGAL_ROUTE_NAMES.DELETE_ACCOUNT}
      badgeLabel="ACCOUNT DELETION"
      title="Account & Data Deletion"
      subtitle={`How to request deactivation or deletion of your ${LEGAL_META.appName} account and personal data.`}
      heroIcon="trash-outline"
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

export default DeleteAccountScreen;
