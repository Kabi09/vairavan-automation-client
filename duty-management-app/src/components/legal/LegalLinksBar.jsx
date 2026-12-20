import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { NavigationContext } from '@react-navigation/native';
import { LEGAL_PAGES_LIST } from '../../constants/legalConfig';
import { COLORS, SPACING } from '../../constants/theme';

/**
 * Reusable horizontal legal links bar for Login, BrandingFooter, and shared footers.
 * Safely reads NavigationContext so it never throws outside a navigator.
 */
export const LegalLinksBar = ({
  style,
  compact = false,
  activeRoute = null,
  navigation: navProp = null,
}) => {
  const navContext = useContext(NavigationContext);
  const nav = navProp || navContext;

  const handleNavigate = (routeName) => {
    if (!routeName || routeName === activeRoute) return;
    try {
      nav?.navigate?.(routeName);
    } catch (err) {
      console.warn('[LegalLinksBar] Navigation failed:', err?.message || err);
    }
  };

  return (
    <View style={[styles.container, compact ? styles.containerCompact : null, style]}>
      {LEGAL_PAGES_LIST.map((page, index) => {
        const isActive = activeRoute === page.routeName;
        const label = compact ? page.shortTitle : page.title;

        return (
          <React.Fragment key={page.routeName}>
            <TouchableOpacity
              onPress={() => handleNavigate(page.routeName)}
              disabled={isActive}
              activeOpacity={0.7}
              accessibilityRole={Platform.OS === 'web' ? 'link' : 'button'}
              accessibilityLabel={page.title}
              style={styles.linkTouch}
              {...(Platform.OS === 'web' && !isActive
                ? {
                    href: page.path,
                    onClick: (e) => {
                      if (e && typeof e.preventDefault === 'function') {
                        e.preventDefault();
                      }
                      handleNavigate(page.routeName);
                    },
                  }
                : {})}
            >
              <Text
                style={[
                  styles.linkText,
                  compact ? styles.linkTextCompact : null,
                  isActive ? styles.linkTextActive : null,
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>

            {index < LEGAL_PAGES_LIST.length - 1 ? (
              <Text style={[styles.separator, compact ? styles.separatorCompact : null]}>
                •
              </Text>
            ) : null}
          </React.Fragment>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    rowGap: 4,
    columnGap: 6,
    paddingHorizontal: SPACING.sm,
  },
  containerCompact: {
    columnGap: 5,
    paddingHorizontal: SPACING.xs,
  },
  linkTouch: {
    paddingVertical: 2,
    paddingHorizontal: 2,
  },
  linkText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  linkTextCompact: {
    fontSize: 11.5,
    fontWeight: '500',
    color: COLORS.textMuted,
  },
  linkTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  separator: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  separatorCompact: {
    fontSize: 10.5,
  },
});

export default LegalLinksBar;
