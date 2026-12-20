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
 * VairaWorks Privacy Policy Screen (/privacy-policy)
 * Static informational document covering verified data handling practices only.
 */
export const PrivacyPolicyScreen = ({ navigation }) => {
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

  const renderDeletePolicyButton = () => (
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
          View step-by-step instructions to request account deactivation or data removal
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
    </TouchableOpacity>
  );

  const sections = [
    {
      id: 'introduction',
      title: 'Introduction',
      icon: 'document-text-outline',
      paragraphs: [
        `This Privacy Policy explains how ${LEGAL_META.appName} collects, uses, stores, shares, and protects information when used by authorized personnel across Android, iOS, and Web (Progressive Web App) platforms.`,
        `${LEGAL_META.appName} is a workforce and field-service duty management application used by ${LEGAL_META.organizationName} to manage employees, client companies, service duties, attendance calendars, leave requests, work expenses, operational announcements, and shared documents.`,
        'By accessing or using the application as an authorized user, you acknowledge the data practices described in this policy.',
      ],
    },
    {
      id: 'app-developer-info',
      title: 'Application and Developer Information',
      icon: 'apps-outline',
      bullets: [
        { label: 'Application Name', text: LEGAL_META.appName },
        { label: 'Client Organization', text: LEGAL_META.organizationName },
        { label: 'Developer', text: LEGAL_META.developerName },
        { label: 'Developer Website', text: LEGAL_META.developerWebsite },
        { label: 'Android Package Identifier', text: LEGAL_META.androidPackage },
        { label: 'Platforms', text: 'Android, iOS, and Web (PWA)' },
      ],
    },
    {
      id: 'information-collected',
      title: 'Information We Collect',
      icon: 'folder-open-outline',
      paragraphs: [
        'We only collect information required to operate workforce management, field-service tracking, attendance, leave administration, expense claims, and internal communication features. This falls into three categories:',
      ],
      bullets: [
        {
          label: 'Information Provided by Users & Administrators',
          text: 'Account profiles, employee records, client/company details, duty descriptions, leave reasons, expense claims, shared documents, and internal messages.',
        },
        {
          label: 'Operational & Field Evidence Data',
          text: 'Check-in/check-out timestamps, customer digital signatures, site proof photos, and expense receipt attachments.',
        },
        {
          label: 'Device & Session Data',
          text: 'Foreground GPS coordinates captured during duty actions, push notification registration tokens (FCM / Expo), authentication tokens, and local draft/cache data stored on the device.',
        },
      ],
    },
    {
      id: 'customer-information',
      title: 'Customer Information',
      icon: 'people-circle-outline',
      paragraphs: [
        'When employees log service visits at client sites, authorized personnel record business contact information related to the customer service engagement:',
      ],
      bullets: [
        { label: 'Customer / Client Contact Name', text: 'Contact person names entered in the client directory or on field duty reports.' },
        { label: 'Customer Phone Number', text: 'Business phone numbers associated with client contacts or service sites.' },
        { label: 'Customer Digital Signature', text: 'Vector/image signatures drawn on the in-app signature pad to confirm service completion, stored with the signature timestamp.' },
      ],
      callout: {
        type: 'info',
        title: 'Office Duties',
        text: 'For internal office duties, customer contact fields are omitted and records default to the internal office entity and optional office phone number.',
      },
    },
    {
      id: 'company-information',
      title: 'Company Information',
      icon: 'business-outline',
      paragraphs: [
        'Administrators and authorized users maintain a directory of internal offices and external client companies serviced by the organization:',
      ],
      bullets: [
        { label: 'Company / Office Name', text: 'Name of the client company or internal branch/office.' },
        { label: 'Location / Address', text: 'City, area, or site location details.' },
        { label: 'Company Phone Number', text: 'Optional business phone number associated with the company or office.' },
        { label: 'Classification & Status', text: 'Type classification (Office or Client Company) and active/inactive directory status.' },
      ],
    },
    {
      id: 'employee-information',
      title: 'Employee Information',
      icon: 'id-card-outline',
      paragraphs: [
        `${LEGAL_META.appName} does not support public self-registration. User accounts are created and managed exclusively by authorized organization administrators.`,
      ],
      bullets: [
        { label: 'Identity & Employment Details', text: 'Full name, Employee ID, designation, joining date, role (Administrator or Employee/Staff), account status (Active or Inactive), and annual Casual Leave allowance.' },
        { label: 'Contact & Personal Details', text: 'Email address, 10-digit phone number, optional date of birth, location/address, and optional profile photo (avatar).' },
        { label: 'Authentication Data', text: 'Account password (stored strictly as a cryptographic hash), session refresh token metadata, and push notification device tokens.' },
      ],
    },
    {
      id: 'work-duty-management',
      title: 'Work and Duty Management',
      icon: 'clipboard-outline',
      paragraphs: [
        'To document field service visits and internal duties, the application records operational work details:',
      ],
      bullets: [
        { label: 'Work Identifiers & Dates', text: 'Sequential work IDs (e.g., WORK-1000), duty date, entity type (Client or Office), and linked company/client references.' },
        { label: 'Service Details', text: 'Machine/equipment name, work category (Electrical, Mechanical, Installation, Maintenance, Repair, or Other), shift in-time/out-time, work description, features/tasks performed, and total working duration.' },
        { label: 'Manpower Team Members', text: 'Optional accompanying team member names, phone numbers, and notes.' },
        { label: 'Verification & Audit Trail', text: 'Submission and admin review status (checked in, submitted, approved, rejected, or correction requested), reviewer remarks, timestamps, and an action audit trail.' },
        { label: 'Linked Expense Claims', text: 'Sequential expense IDs (e.g., EXP-1000), expense date, category, custom title, outbound/return travel distances, unit rates, quantities, manual/calculated amounts, descriptions, grand totals, and proof receipts.' },
      ],
    },
    {
      id: 'attendance-information',
      title: 'Attendance Information',
      icon: 'calendar-outline',
      paragraphs: [
        'Attendance and leave metrics are derived from verified duty records, leave applications, and the organization holiday calendar:',
      ],
      bullets: [
        { label: 'Check-In / Check-Out', text: 'Timestamps recorded when employees start and finish a duty visit, along with computed duration.' },
        { label: 'Monthly Calendar Summaries', text: 'Scheduled working days (Monday to Saturday), days worked, Sundays (weekly holidays), and official company holidays.' },
        { label: 'Leave Records', text: 'Casual Leave and Comp-Off applications including start/end dates, working-day count (excluding Sundays and recognized holidays), reason, status (pending, approved, rejected, cancelled), and administrator remarks or rejection reasons.' },
        { label: 'Sunday Comp-Off & Overtime', text: 'Automatic Comp-Off credit records earned from valid Sunday check-in/check-out attendance (maximum one credit per Sunday), and Sunday work duration used as overtime (OT) metrics in administrative reports.' },
      ],
    },
    {
      id: 'gps-location-data',
      title: 'GPS and Location Data',
      icon: 'location-outline',
      paragraphs: [
        `${LEGAL_META.appName} collects foreground ("while using the app") GPS location data solely to verify service visits and attendance at client sites or office locations.`,
      ],
      bullets: [
        { label: 'What Is Captured', text: 'Latitude, longitude, accuracy metric, timestamp, and reverse-geocoded site address string.' },
        { label: 'When It Is Captured', text: 'Only when an authorized user initiates check-in, check-out, or explicitly taps to tag a service location on a duty report.' },
        { label: 'No Background Tracking', text: 'The application does not continuously track or collect GPS location in the background when the app is closed or inactive.' },
        { label: 'Map Viewing', text: 'Administrators and authorized users may open recorded duty coordinates in external mapping services (such as Google Maps or the device maps app) for verification.' },
      ],
    },
    {
      id: 'device-permissions',
      title: 'Device Permissions',
      icon: 'phone-portrait-outline',
      paragraphs: [
        'The Android and iOS builds declare device permissions to enable specific operational features. Users can review or revoke these permissions at any time in device Settings (revoking a permission may limit the corresponding feature):',
      ],
      bullets: [
        { label: 'Camera (CAMERA)', text: 'Used to capture site proof photos and expense receipt images directly from the device camera.' },
        { label: 'Photos, Media & Storage (READ_EXTERNAL_STORAGE, WRITE_EXTERNAL_STORAGE)', text: 'Used to select existing photos/avatars/documents from the device gallery or file picker, and to save exported PDF/Excel/CSV reports or downloaded shared documents (including via Android Storage Access Framework).' },
        { label: 'Location While In Use (ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION)', text: 'Used to capture GPS coordinates and approximate site addresses during duty check-in, check-out, or location tagging.' },
        { label: 'Notifications & Vibration (POST_NOTIFICATIONS, VIBRATE)', text: 'Used to display operational alerts such as leave decisions, duty submissions, expense updates, holiday notices, shared documents, and management messages.' },
        { label: 'Audio (RECORD_AUDIO)', text: 'Present in the current Android build manifest configuration; however, audio recording is not actively used by any current VairaWorks feature.' },
      ],
      callout: {
        type: 'note',
        title: 'Permission Transparency',
        text: 'Permissions such as Camera, Location, Photos, and Notifications are requested when needed and can be managed in your operating system privacy settings.',
      },
    },
    {
      id: 'photos-documents',
      title: 'Photos and Documents',
      icon: 'images-outline',
      paragraphs: [
        'Users can upload visual evidence and business files needed for daily operations:',
      ],
      bullets: [
        { label: 'Profile Avatars', text: 'Optional employee/admin profile pictures uploaded from the device photo library.' },
        { label: 'Duty Proof Photos', text: 'Site work proof photographs captured via camera or selected from gallery (up to 3 photos per duty report).' },
        { label: 'Digital Signatures', text: 'Customer or office sign-off signatures captured via the touch signature pad.' },
        { label: 'Expense Receipts', text: 'Photos of bills or proof documents attached to itemized expense claims.' },
        { label: 'Shared Documents', text: 'Organization files shared between staff and administrators (PDF, Word, Excel, slides, images, archives, or text; up to 10 files per upload, up to 25 MB each). Uploaders or administrators can delete shared documents, which soft-deletes the database record and triggers deletion of the stored files from object storage.' },
      ],
    },
    {
      id: 'how-info-used',
      title: 'How Information Is Used',
      icon: 'settings-outline',
      bullets: [
        'Authenticate authorized users and enforce role-based access (Administrator vs. Employee/Staff).',
        'Record, track, review, and audit field service duties, machine work, and office assignments.',
        'Maintain daily attendance logs, monthly calendars, leave balances, and Sunday Comp-Off credits.',
        'Calculate, verify, and manage work-related travel and expense claims.',
        'Enable internal file sharing, holiday schedules, announcements, and management notices.',
        'Deliver push and in-app notifications related to operational events.',
        'Generate downloadable PDF and Excel (.xlsx / .csv) operational and executive reports for authorized administrators.',
        'Maintain API reliability, security rate-limiting, and session integrity.',
      ],
    },
    {
      id: 'data-storage-security',
      title: 'Data Storage and Security',
      icon: 'lock-closed-outline',
      paragraphs: [
        'We apply practical technical and organizational safeguards aligned with the architecture of the application:',
      ],
      bullets: [
        { label: 'Cloud Database & File Storage', text: 'Structured records are stored in MongoDB Atlas. Uploaded photos, signatures, receipts, and shared documents are stored in Cloudflare R2 object storage.' },
        { label: 'Credential & Password Protection', text: 'Account passwords are hashed using bcryptjs and excluded from API responses. Authentication uses signed JWT access tokens and refresh tokens.' },
        { label: 'Device-Side Storage', text: 'On mobile (Android/iOS), authentication tokens are stored via expo-secure-store (with AsyncStorage fallback). On Web/PWA, session tokens are stored in browser localStorage. Work and expense form drafts are saved locally using AsyncStorage/localStorage until submitted or cleared.' },
        { label: 'PWA Service Worker Caching', text: 'The Web app uses a Service Worker to cache static app assets and successful GET responses for offline resilience. Non-GET mutations and login/refresh-token endpoints are never cached.' },
        { label: 'Backend Safeguards', text: 'Role-based authorization middleware, Helmet HTTP security headers, input validation rules, and IP/authentication rate limiting are enforced on the API.' },
      ],
      callout: {
        type: 'warning',
        title: 'Security Limitation Notice',
        text: 'While reasonable safeguards are implemented to protect data in transit and at rest, no method of electronic transmission or cloud storage is completely immune from risk.',
      },
    },
    {
      id: 'third-party-services',
      title: 'Third-Party Services',
      icon: 'layers-outline',
      paragraphs: [
        `${LEGAL_META.appName} relies on the following third-party infrastructure and platform services solely to provide application functionality:`,
      ],
      bullets: [
        { label: 'MongoDB Atlas', text: 'Managed cloud database hosting for application records.' },
        { label: 'Cloudflare R2', text: 'S3-compatible object storage for avatars, proof photos, signatures, receipts, and shared documents.' },
        { label: 'Firebase Cloud Messaging (FCM) & Expo Push Service', text: 'Delivery of push notifications to registered mobile device tokens.' },
        { label: 'Cloudinary', text: 'Hosts the static application logo image used in push notification banners.' },
        { label: 'Google Maps / Device Maps Apps', text: 'External links opened when users choose to view recorded duty GPS coordinates on a map.' },
        { label: 'Cloud Hosting Infrastructure', text: 'Hosts the web client and backend API services.' },
      ],
    },
    {
      id: 'data-sharing',
      title: 'Data Sharing',
      icon: 'share-social-outline',
      paragraphs: [
        'We do not sell personal information and do not integrate third-party advertising SDKs or cross-app ad tracking.',
        'Information processed in VairaWorks is shared only in the following circumstances:',
      ],
      bullets: [
        { label: 'Within Your Organization', text: 'Authorized administrators at Vairavan Automation can view employee profiles, duties, GPS check-in/out records, attendance calendars, leave requests, expense claims, and shared documents as required for workforce supervision and reporting.' },
        { label: 'Service Providers', text: 'With the infrastructure providers listed above strictly as necessary to host, store, and deliver application features.' },
        { label: 'Legal Requirements', text: 'When disclosure is required to comply with applicable law, regulation, legal process, or lawful governmental request.' },
      ],
    },
    {
      id: 'data-retention-deletion',
      title: 'Data Retention and Deletion',
      icon: 'time-outline',
      paragraphs: [
        'Operational and account records are retained for as long as the user account or organization relationship remains active, and as needed to fulfill business, payroll, accounting, tax, audit, warranty, or legal compliance obligations.',
        'Administrators can deactivate user accounts (setting status to inactive) to immediately revoke login access. Shared documents may be deleted by their uploader or an administrator.',
        'Users may request account deactivation and personal data deletion using the process outlined in our Account & Data Deletion Policy.',
      ],
      renderExtra: renderDeletePolicyButton,
    },
    {
      id: 'user-privacy-rights',
      title: 'User Privacy Rights',
      icon: 'shield-checkmark-outline',
      paragraphs: [
        'Depending on applicable law and your employment relationship with your organization, you have the following options and rights:',
      ],
      bullets: [
        { label: 'Access & Update Profile', text: 'View and update editable profile fields (name, email, phone number, date of birth, location, and avatar) directly on the Profile screen.' },
        { label: 'Change Password', text: 'Update your account password anytime from Profile → Security & Settings → Change Password.' },
        { label: 'Manage Device Permissions', text: 'Grant or revoke Camera, Location, Storage/Photos, and Notification permissions in your device settings.' },
        { label: 'Clear Local Session Data', text: 'Signing out clears stored authentication tokens and unlinks your push notification device token from your account.' },
        { label: 'Deletion & Data Requests', text: 'Contact your organization administrator or the developer via the channels below to request access, correction, or deletion of personal data.' },
      ],
    },
    {
      id: 'childrens-privacy',
      title: "Children's Privacy",
      icon: 'people-outline',
      paragraphs: [
        `${LEGAL_META.appName} is strictly an internal business and workforce management application intended for authorized employees and administrators. It is not directed toward children under the age of 13 (or the minimum legal age in the applicable jurisdiction).`,
        'We do not knowingly collect personal information from children. If you believe information belonging to a child has been entered into the application in error, please notify your organization administrator or contact the developer via the website below.',
      ],
    },
    {
      id: 'policy-updates',
      title: 'Policy Updates',
      icon: 'refresh-circle-outline',
      paragraphs: [
        `${LEGAL_META.developerName} may update this Privacy Policy from time to time to reflect changes in application features, permissions, infrastructure providers, or legal requirements.`,
        'When updates are published, the "Last Updated" date displayed at the top and bottom of this policy will be revised accordingly. Continued use of the application after an update indicates acknowledgment of the revised policy.',
      ],
    },
    {
      id: 'contact-information',
      title: 'Contact Information',
      icon: 'mail-open-outline',
      paragraphs: [
        `For questions about employment records, account provisioning, duty logs, leave balances, or internal data requests, please contact your organization administrator at ${LEGAL_META.organizationName}.`,
        `For application privacy, technical, or Google Play compliance inquiries, please contact the developer, ${LEGAL_META.developerName}, via the official developer website below:`,
      ],
      renderExtra: renderDeveloperLinkCard,
    },
    {
      id: 'effective-last-updated',
      title: 'Effective Date and Last Updated Date',
      icon: 'calendar-clear-outline',
      bullets: [
        { label: 'Effective Date', text: LEGAL_META.effectiveDate },
        { label: 'Last Updated Date', text: LEGAL_META.lastUpdated },
      ],
    },
  ];

  return (
    <LegalPageLayout
      routeName={LEGAL_ROUTE_NAMES.PRIVACY_POLICY}
      badgeLabel="PRIVACY POLICY"
      title="Privacy Policy"
      subtitle={`How ${LEGAL_META.appName} collects, uses, stores, and safeguards workforce, customer, and operational information.`}
      heroIcon="shield-checkmark-outline"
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

export default PrivacyPolicyScreen;
