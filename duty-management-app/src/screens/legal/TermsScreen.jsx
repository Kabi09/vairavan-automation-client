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
 * VairaWorks Terms & Conditions Screen (/terms)
 * Static legal terms governing authorized organizational use.
 */
export const TermsScreen = ({ navigation }) => {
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
        <Text style={styles.actionSubtitle}>{LEGAL_META.developerWebsite}</Text>
      </View>
      <Ionicons name="open-outline" size={18} color={COLORS.primary} />
    </TouchableOpacity>
  );

  const sections = [
    {
      id: 'application-usage',
      title: 'Application Usage',
      icon: 'apps-outline',
      paragraphs: [
        `These Terms and Conditions govern access to and use of the ${LEGAL_META.appName} application across Android, iOS, and Web (Progressive Web App) platforms.`,
        `${LEGAL_META.appName} is provided solely for internal workforce operations, field-service duty reporting, attendance tracking, leave management, expense claims, operational notifications, and shared document collaboration for ${LEGAL_META.organizationName}.`,
      ],
    },
    {
      id: 'authorized-users',
      title: 'Authorized Users',
      icon: 'shield-checkmark-outline',
      paragraphs: [
        `Access to ${LEGAL_META.appName} is restricted strictly to authorized employees, staff members, and administrators provisioned by ${LEGAL_META.organizationName}.`,
        'There is no public registration. Individuals who have not been authorized by an organization administrator may not access or attempt to access any protected portion of the application.',
      ],
    },
    {
      id: 'user-accounts',
      title: 'User Accounts',
      icon: 'person-circle-outline',
      bullets: [
        { label: 'Provisioning', text: 'Accounts are created, assigned roles (Administrator or Employee/Staff), updated, and deactivated by authorized organization administrators.' },
        { label: 'Credential Security', text: 'You are responsible for keeping your password confidential, using a strong password, and not sharing your login credentials with any other person.' },
        { label: 'Unauthorized Access', text: 'Notify your organization administrator promptly if you suspect unauthorized access to your account or loss of a logged-in device.' },
      ],
    },
    {
      id: 'user-responsibilities',
      title: 'User Responsibilities',
      icon: 'checkmark-done-circle-outline',
      bullets: [
        'Record accurate and truthful duty dates, check-in/check-out times, machine details, work descriptions, and accompanying team details.',
        'Capture genuine foreground GPS location tags at the actual service site or office location during check-in and check-out.',
        'Obtain authentic customer or office sign-off signatures and upload legitimate proof photographs.',
        'Submit accurate travel distances, item descriptions, amounts, and receipts for expense claims.',
        'Use shared documents and internal messaging strictly for legitimate, lawful organizational purposes.',
        'Comply with all applicable workplace policies and local laws while using the application.',
      ],
    },
    {
      id: 'company-customer-data',
      title: 'Company and Customer Data',
      icon: 'business-outline',
      paragraphs: [
        `All business records entered into ${LEGAL_META.appName} — including company and client directories, customer contact names and phone numbers, duty reports, customer signatures, proof photos, attendance logs, leave records, expense claims, and shared documents — are managed for and owned by ${LEGAL_META.organizationName}.`,
        'Authorized users must treat customer contact details, internal announcements, and organizational documents as confidential business information and must not copy, distribute, or disclose them outside authorized work duties.',
      ],
    },
    {
      id: 'acceptable-use',
      title: 'Acceptable Use',
      icon: 'ban-outline',
      paragraphs: [
        'When using VairaWorks, you agree NOT to:',
      ],
      bullets: [
        'Attempt to bypass authentication, role-based permissions, or security safeguards.',
        'Submit falsified attendance records, manipulated GPS locations, forged signatures, or fraudulent expense claims.',
        'Upload unlawful, offensive, infringing, or malicious files or executable payloads.',
        'Interfere with, disrupt, overload, or degrade application servers, APIs, or storage services.',
        'Reverse engineer, decompile, scrape, or copy any part of the application except where permitted by applicable law.',
        'Use the application for unauthorized commercial activity unrelated to organization operations.',
      ],
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual Property',
      icon: 'ribbon-outline',
      paragraphs: [
        `The ${LEGAL_META.appName} software application, user interface, source code, design system, and developer branding are the intellectual property of ${LEGAL_META.developerName}.`,
        `Organization names, logos, and operational business data belonging to ${LEGAL_META.organizationName} remain the property of their respective owners.`,
        'Authorized users are granted a limited, non-exclusive, non-transferable, revocable license to use the application solely for authorized organizational operations.',
      ],
    },
    {
      id: 'service-availability',
      title: 'Service Availability',
      icon: 'cloud-outline',
      paragraphs: [
        `${LEGAL_META.appName} is provided on an "as is" and "as available" basis. While we aim to maintain dependable uptime, availability may be affected by scheduled maintenance, software updates, device/network connectivity, or disruptions in third-party infrastructure (database, object storage, hosting, or push notification providers).`,
        'Certain client features (such as local form drafts and cached PWA shell assets) are designed to help reduce disruption during brief connectivity interruptions, but active internet access is required to synchronize submissions and notifications.',
      ],
    },
    {
      id: 'account-termination',
      title: 'Account Termination',
      icon: 'close-circle-outline',
      paragraphs: [
        `${LEGAL_META.organizationName} administrators may suspend, deactivate, or restrict any user account at any time — including upon termination of employment, change in role, suspected security risk, or breach of these Terms.`,
        'If you wish to request account deactivation or personal data deletion, please review the Account & Data Deletion Policy for the applicable request channels and retention terms.',
      ],
      renderExtra: () => (
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation?.navigate?.(LEGAL_ROUTE_NAMES.DELETE_ACCOUNT)}
          activeOpacity={0.75}
          accessibilityRole={Platform.OS === 'web' ? 'link' : 'button'}
        >
          <View style={[styles.actionIconWrap, styles.actionIconWarn]}>
            <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
          </View>
          <View style={styles.actionTextWrap}>
            <Text style={styles.actionTitle}>Account & Data Deletion Policy</Text>
            <Text style={styles.actionSubtitle}>
              Review what data is deleted or retained upon account removal
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
        </TouchableOpacity>
      ),
    },
    {
      id: 'limitations-liability',
      title: 'Limitations of Liability',
      icon: 'alert-circle-outline',
      paragraphs: [
        `To the maximum extent permitted by applicable law, ${LEGAL_META.developerName} shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or loss of data, revenue, or business interruption arising from:`,
      ],
      bullets: [
        'Inaccurate, incomplete, or unauthorized data entered by users or administrators.',
        'Loss of credentials due to user negligence or shared device access.',
        'Temporary downtime, mobile network outages, GPS inaccuracy, or third-party cloud service interruptions.',
        'Unauthorized use of the application outside these Terms.',
      ],
    },
    {
      id: 'changes-to-terms',
      title: 'Changes to Terms',
      icon: 'refresh-outline',
      paragraphs: [
        `These Terms and Conditions may be revised periodically to reflect updated features, operational policies, or legal obligations. The latest version will always be available on this page with its revised "Last Updated" date (${LEGAL_META.lastUpdated}).`,
        'Continued use of VairaWorks after changes are posted constitutes acceptance of the updated Terms.',
      ],
    },
    {
      id: 'contact-information',
      title: 'Contact Information',
      icon: 'mail-open-outline',
      paragraphs: [
        `For employment, account status, duty review, or internal policy questions, please contact your organization administrator at ${LEGAL_META.organizationName}.`,
        `For technical or legal inquiries regarding the ${LEGAL_META.appName} application, please reach ${LEGAL_META.developerName} through the official website below:`,
      ],
      renderExtra: renderDeveloperLinkCard,
    },
  ];

  return (
    <LegalPageLayout
      routeName={LEGAL_ROUTE_NAMES.TERMS}
      badgeLabel="TERMS & CONDITIONS"
      title="Terms & Conditions"
      subtitle={`Terms governing authorized access and operational use of ${LEGAL_META.appName}.`}
      heroIcon="document-text-outline"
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
  actionIconWarn: {
    backgroundColor: COLORS.dangerLight,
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

export default TermsScreen;
