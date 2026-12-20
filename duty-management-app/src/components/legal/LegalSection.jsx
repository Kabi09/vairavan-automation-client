import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, SHADOWS } from '../../constants/theme';

const CALLOUT_THEMES = {
  info: {
    bg: COLORS.infoLight,
    border: COLORS.info,
    icon: 'information-circle-outline',
    titleColor: '#0369A1',
  },
  warning: {
    bg: COLORS.warningLight,
    border: COLORS.warning,
    icon: 'alert-circle-outline',
    titleColor: '#B45309',
  },
  note: {
    bg: COLORS.primarySubtle,
    border: COLORS.primary,
    icon: 'shield-checkmark-outline',
    titleColor: COLORS.primaryDark,
  },
};

/**
 * Reusable section card for static legal & compliance documents.
 * Reports its layout Y offset so Table of Contents links can scroll directly to it.
 */
export const LegalSection = ({
  id,
  number,
  title,
  icon,
  paragraphs = [],
  bullets = [],
  callout = null,
  children,
  onSectionLayout,
}) => {
  const calloutTheme = callout ? CALLOUT_THEMES[callout.type] || CALLOUT_THEMES.info : null;

  return (
    <View
      style={styles.card}
      onLayout={(e) => {
        if (onSectionLayout && id) {
          onSectionLayout(id, e.nativeEvent.layout.y);
        }
      }}
      nativeID={id}
    >
      {/* Heading Row */}
      <View style={styles.headerRow}>
        {number !== undefined && number !== null ? (
          <View style={styles.numberBadge}>
            <Text style={styles.numberText}>{String(number).padStart(2, '0')}</Text>
          </View>
        ) : null}

        {icon ? (
          <Ionicons
            name={icon}
            size={19}
            color={COLORS.primary}
            style={styles.headerIcon}
          />
        ) : null}

        <Text style={styles.title} selectable accessibilityRole="header">
          {title}
        </Text>
      </View>

      {/* Paragraphs */}
      {Array.isArray(paragraphs) && paragraphs.length > 0 ? (
        <View style={styles.paragraphsWrap}>
          {paragraphs.map((text, idx) => (
            <Text key={`p-${idx}`} style={styles.paragraph} selectable>
              {text}
            </Text>
          ))}
        </View>
      ) : null}

      {/* Bullets */}
      {Array.isArray(bullets) && bullets.length > 0 ? (
        <View style={styles.bulletsWrap}>
          {bullets.map((item, idx) => {
            const isObj = item && typeof item === 'object';
            return (
              <View key={`b-${idx}`} style={styles.bulletRow}>
                <View style={styles.bulletDot} />
                <Text style={styles.bulletText} selectable>
                  {isObj && item.label ? (
                    <Text style={styles.bulletLabel}>{item.label}: </Text>
                  ) : null}
                  {isObj ? item.text : String(item)}
                </Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {/* Optional Callout Box */}
      {callout && calloutTheme ? (
        <View
          style={[
            styles.calloutBox,
            {
              backgroundColor: calloutTheme.bg,
              borderLeftColor: calloutTheme.border,
            },
          ]}
        >
          <Ionicons
            name={calloutTheme.icon}
            size={18}
            color={calloutTheme.border}
            style={styles.calloutIcon}
          />
          <View style={styles.calloutContent}>
            {callout.title ? (
              <Text
                style={[styles.calloutTitle, { color: calloutTheme.titleColor }]}
                selectable
              >
                {callout.title}
              </Text>
            ) : null}
            {callout.text ? (
              <Text style={styles.calloutText} selectable>
                {callout.text}
              </Text>
            ) : null}
          </View>
        </View>
      ) : null}

      {/* Optional Custom Content */}
      {children ? <View style={styles.childrenWrap}>{children}</View> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    ...SHADOWS.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceAlt,
  },
  numberBadge: {
    backgroundColor: COLORS.primarySubtle,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  numberText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 0.4,
  },
  headerIcon: {
    marginRight: SPACING.sm,
  },
  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 23,
  },
  paragraphsWrap: {
    gap: SPACING.sm,
  },
  paragraph: {
    fontSize: 14.5,
    lineHeight: 22,
    color: COLORS.textSecondary,
  },
  bulletsWrap: {
    marginTop: SPACING.sm,
    gap: SPACING.sm,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 2,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primaryLight,
    marginTop: 8,
    marginRight: SPACING.sm + 2,
    flexShrink: 0,
  },
  bulletText: {
    flex: 1,
    fontSize: 14.2,
    lineHeight: 21.5,
    color: COLORS.textSecondary,
  },
  bulletLabel: {
    fontWeight: '700',
    color: COLORS.text,
  },
  calloutBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderLeftWidth: 4,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    marginTop: SPACING.md,
  },
  calloutIcon: {
    marginRight: SPACING.sm,
    marginTop: 2,
  },
  calloutContent: {
    flex: 1,
  },
  calloutTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    marginBottom: 2,
  },
  calloutText: {
    fontSize: 13.5,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },
  childrenWrap: {
    marginTop: SPACING.md,
  },
});

export default LegalSection;
