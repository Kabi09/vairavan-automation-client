import React, { useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useResponsive } from '../../hooks/useResponsive';
import ScreenHeader from '../ScreenHeader';
import BrandingFooter from '../BrandingFooter';
import LegalSection from './LegalSection';
import { LEGAL_META, LEGAL_PAGES_LIST } from '../../constants/legalConfig';
import { COLORS, SPACING, RADIUS, SHADOWS } from '../../constants/theme';

/**
 * Shared responsive page shell for all VairaWorks legal & support screens.
 * Supports mobile, tablet, and desktop (sidebar Table of Contents on desktop),
 * smart back navigation, cross-page links, and unauthenticated access.
 */
export const LegalPageLayout = ({
  routeName,
  badgeLabel,
  title,
  subtitle,
  heroIcon = 'shield-checkmark-outline',
  sections = [],
  children,
  navigation,
}) => {
  const { isAuthenticated, isAdmin, isLoading } = useAuth();
  const { isDesktop, isTablet, gutter } = useResponsive();

  const scrollViewRef = useRef(null);
  const sectionsContainerYRef = useRef(0);
  const sectionOffsetsRef = useRef({});

  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id || null);
  const [tocExpanded, setTocExpanded] = useState(false);

  const relatedPages = LEGAL_PAGES_LIST.filter((p) => p.routeName !== routeName);

  const handleBack = useCallback(() => {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
      return;
    }
    if (!isLoading && navigation?.reset) {
      const fallbackRoute = isAuthenticated
        ? isAdmin
          ? 'AdminRoot'
          : 'EmployeeRoot'
        : 'Login';
      navigation.reset({
        index: 0,
        routes: [{ name: fallbackRoute }],
      });
    } else if (navigation?.navigate) {
      navigation.navigate('Login');
    }
  }, [navigation, isLoading, isAuthenticated, isAdmin]);

  const handleSectionLayout = useCallback((id, y) => {
    sectionOffsetsRef.current[id] = y;
  }, []);

  const handleJumpToSection = useCallback((id) => {
    setActiveSectionId(id);
    const localY = sectionOffsetsRef.current[id];
    if (typeof localY === 'number' && scrollViewRef.current) {
      const targetY = Math.max(0, sectionsContainerYRef.current + localY - 16);
      scrollViewRef.current.scrollTo({ y: targetY, animated: true });
    }
    if (!isDesktop && !isTablet) {
      setTocExpanded(false);
    }
  }, [isDesktop, isTablet]);

  const renderHeroCard = () => (
    <View style={styles.heroCard}>
      <View style={styles.heroTopRow}>
        <View style={styles.heroIconWrap}>
          <Ionicons name={heroIcon} size={24} color={COLORS.primary} />
        </View>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>{badgeLabel}</Text>
        </View>
      </View>

      <Text style={styles.heroTitle} selectable accessibilityRole="header">
        {title}
      </Text>
      {subtitle ? (
        <Text style={styles.heroSubtitle} selectable>
          {subtitle}
        </Text>
      ) : null}

      <View style={styles.metaGrid}>
        <View style={styles.metaPill}>
          <Ionicons name="apps-outline" size={14} color={COLORS.primary} />
          <Text style={styles.metaLabel}>App: </Text>
          <Text style={styles.metaValue} selectable>{LEGAL_META.appName}</Text>
        </View>

        <View style={styles.metaPill}>
          <Ionicons name="business-outline" size={14} color={COLORS.primary} />
          <Text style={styles.metaLabel}>Developer: </Text>
          <Text style={styles.metaValue} selectable>{LEGAL_META.developerName}</Text>
        </View>

        <View style={styles.metaPill}>
          <Ionicons name="calendar-outline" size={14} color={COLORS.primary} />
          <Text style={styles.metaLabel}>Effective: </Text>
          <Text style={styles.metaValue} selectable>{LEGAL_META.effectiveDate}</Text>
        </View>

        <View style={styles.metaPill}>
          <Ionicons name="time-outline" size={14} color={COLORS.primary} />
          <Text style={styles.metaLabel}>Updated: </Text>
          <Text style={styles.metaValue} selectable>{LEGAL_META.lastUpdated}</Text>
        </View>
      </View>
    </View>
  );

  const renderTocItems = () => (
    <View style={styles.tocList}>
      {sections.map((section, idx) => {
        const isActive = activeSectionId === section.id;
        return (
          <TouchableOpacity
            key={section.id}
            style={[styles.tocItem, isActive ? styles.tocItemActive : null]}
            onPress={() => handleJumpToSection(section.id)}
            activeOpacity={0.7}
          >
            <Text style={[styles.tocNumber, isActive ? styles.tocNumberActive : null]}>
              {String(idx + 1).padStart(2, '0')}
            </Text>
            <Text
              style={[styles.tocText, isActive ? styles.tocTextActive : null]}
              numberOfLines={2}
            >
              {section.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  const renderMobileTabletToc = () => {
    const isExpanded = isTablet || tocExpanded;
    return (
      <View style={styles.mobileTocCard}>
        <TouchableOpacity
          style={styles.mobileTocHeader}
          onPress={() => {
            if (!isTablet) setTocExpanded((prev) => !prev);
          }}
          activeOpacity={isTablet ? 1 : 0.7}
        >
          <View style={styles.mobileTocHeaderLeft}>
            <Ionicons name="list-outline" size={18} color={COLORS.primary} />
            <Text style={styles.tocHeading}>Table of Contents</Text>
            <View style={styles.tocCountBadge}>
              <Text style={styles.tocCountText}>{sections.length}</Text>
            </View>
          </View>
          {!isTablet ? (
            <Ionicons
              name={tocExpanded ? 'chevron-up' : 'chevron-down'}
              size={18}
              color={COLORS.textSecondary}
            />
          ) : null}
        </TouchableOpacity>

        {isExpanded ? renderTocItems() : null}
      </View>
    );
  };

  const renderRelatedPages = () => (
    <View style={styles.relatedCard}>
      <Text style={styles.relatedHeading}>Related Legal & Support Pages</Text>
      <View style={[styles.relatedGrid, isTablet || isDesktop ? styles.relatedGridWide : null]}>
        {relatedPages.map((page) => (
          <TouchableOpacity
            key={page.routeName}
            style={[
              styles.relatedItem,
              isTablet || isDesktop ? styles.relatedItemWide : null,
            ]}
            onPress={() => navigation?.navigate?.(page.routeName)}
            activeOpacity={0.75}
            accessibilityRole={Platform.OS === 'web' ? 'link' : 'button'}
          >
            <View style={styles.relatedIconWrap}>
              <Ionicons name={page.icon} size={18} color={COLORS.primary} />
            </View>
            <View style={styles.relatedTextWrap}>
              <Text style={styles.relatedTitle}>{page.title}</Text>
              <Text style={styles.relatedDesc} numberOfLines={2}>
                {page.description}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderSectionsList = () => (
    <View
      onLayout={(e) => {
        sectionsContainerYRef.current = e.nativeEvent.layout.y;
      }}
    >
      {sections.map((section, idx) => (
        <LegalSection
          key={section.id}
          id={section.id}
          number={idx + 1}
          title={section.title}
          icon={section.icon}
          paragraphs={section.paragraphs}
          bullets={section.bullets}
          callout={section.callout}
          onSectionLayout={handleSectionLayout}
        >
          {section.renderExtra ? section.renderExtra() : null}
        </LegalSection>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScreenHeader
        title={title}
        subtitle={`${LEGAL_META.appName} • ${LEGAL_META.developerName}`}
        onBack={handleBack}
      />

      {isDesktop ? (
        <View style={[styles.desktopRoot, { paddingHorizontal: gutter }]}>
          {/* Sticky Desktop Table of Contents Sidebar */}
          <View style={styles.sidebarColumn}>
            <View style={styles.sidebarCard}>
              <View style={styles.sidebarHeader}>
                <Ionicons name="list-outline" size={18} color={COLORS.primary} />
                <Text style={styles.tocHeading}>Contents</Text>
                <View style={styles.tocCountBadge}>
                  <Text style={styles.tocCountText}>{sections.length}</Text>
                </View>
              </View>
              <ScrollView
                style={styles.sidebarScroll}
                showsVerticalScrollIndicator={false}
              >
                {renderTocItems()}
              </ScrollView>
            </View>
          </View>

          {/* Scrollable Document Content */}
          <ScrollView
            ref={scrollViewRef}
            style={styles.desktopMainScroll}
            contentContainerStyle={styles.desktopMainContent}
            showsVerticalScrollIndicator
          >
            {renderHeroCard()}
            {renderSectionsList()}
            {children ? <View style={styles.extraChildren}>{children}</View> : null}
            {renderRelatedPages()}
            <BrandingFooter style={styles.footerSpacing} showLegalLinks={false} />
          </ScrollView>
        </View>
      ) : (
        <ScrollView
          ref={scrollViewRef}
          style={styles.mobileScroll}
          contentContainerStyle={[
            styles.mobileContent,
            {
              paddingHorizontal: gutter,
              maxWidth: isTablet ? 780 : '100%',
              alignSelf: 'center',
              width: '100%',
            },
          ]}
          showsVerticalScrollIndicator
        >
          {renderHeroCard()}
          {renderMobileTabletToc()}
          {renderSectionsList()}
          {children ? <View style={styles.extraChildren}>{children}</View> : null}
          {renderRelatedPages()}
          <BrandingFooter style={styles.footerSpacing} showLegalLinks={false} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  desktopRoot: {
    flex: 1,
    flexDirection: 'row',
    maxWidth: 1180,
    width: '100%',
    alignSelf: 'center',
    gap: SPACING.xxl,
    paddingTop: SPACING.xl,
  },
  sidebarColumn: {
    width: 270,
    flexShrink: 0,
    paddingBottom: SPACING.xl,
  },
  sidebarCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    maxHeight: '100%',
    ...SHADOWS.sm,
  },
  sidebarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingBottom: SPACING.sm,
    marginBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceAlt,
  },
  sidebarScroll: {
    flexGrow: 0,
  },
  desktopMainScroll: {
    flex: 1,
  },
  desktopMainContent: {
    maxWidth: 860,
    paddingBottom: SPACING.xxxl,
  },
  mobileScroll: {
    flex: 1,
  },
  mobileContent: {
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  heroCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    ...SHADOWS.md,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  heroIconWrap: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primarySubtle,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBadge: {
    backgroundColor: COLORS.primarySubtle,
    paddingHorizontal: SPACING.md,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  heroBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 0.6,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    lineHeight: 30,
  },
  heroSubtitle: {
    fontSize: 14.5,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginTop: SPACING.xs + 2,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.lg,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceAlt,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 4,
  },
  metaLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  metaValue: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: '700',
  },
  mobileTocCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    ...SHADOWS.sm,
  },
  mobileTocHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  mobileTocHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  tocHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  tocCountBadge: {
    backgroundColor: COLORS.primarySubtle,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
  },
  tocCountText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  tocList: {
    marginTop: SPACING.sm,
    gap: 2,
  },
  tocItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.sm,
    gap: SPACING.sm,
  },
  tocItemActive: {
    backgroundColor: COLORS.primarySubtle,
  },
  tocNumber: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
    width: 20,
  },
  tocNumberActive: {
    color: COLORS.primary,
  },
  tocText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  tocTextActive: {
    color: COLORS.primaryDark,
    fontWeight: '700',
  },
  extraChildren: {
    marginBottom: SPACING.md,
  },
  relatedCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xl,
    marginTop: SPACING.xs,
    marginBottom: SPACING.lg,
    ...SHADOWS.sm,
  },
  relatedHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  relatedGrid: {
    gap: SPACING.sm,
  },
  relatedGridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  relatedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  relatedItemWide: {
    flex: 1,
    minWidth: 210,
  },
  relatedIconWrap: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.primarySubtle,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  relatedTextWrap: {
    flex: 1,
  },
  relatedTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  relatedDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
    lineHeight: 16,
  },
  footerSpacing: {
    marginTop: SPACING.sm,
    marginBottom: SPACING.md,
  },
});

export default LegalPageLayout;
