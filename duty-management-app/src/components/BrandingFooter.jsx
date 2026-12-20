import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import LegalLinksBar from './legal/LegalLinksBar';
import { LEGAL_META, openExternalUrl } from '../constants/legalConfig';
import { COLORS, SPACING } from '../constants/theme';

const BRANDING_URL = LEGAL_META.developerWebsite;

/**
 * Reusable Minimal Branding Footer
 * Optionally displays compact legal & support navigation links above
 * "Developed by Ameyy Digital Services" with an external link icon.
 */
export const BrandingFooter = ({
  style,
  textStyle,
  linkStyle,
  iconSize = 11,
  showLegalLinks = true,
}) => {
  const handleOpenLink = async () => {
    await openExternalUrl(BRANDING_URL);
  };

  return (
    <View style={[styles.container, style]}>
      {showLegalLinks ? <LegalLinksBar compact style={styles.legalLinksRow} /> : null}

      <TouchableOpacity
        style={styles.touchableRow}
        onPress={handleOpenLink}
        activeOpacity={0.7}
        accessibilityRole="link"
        accessibilityLabel={`Developed by ${LEGAL_META.developerName}`}
        {...(Platform.OS === 'web'
          ? {
              href: BRANDING_URL,
              hrefAttrs: { target: '_blank', rel: 'noopener noreferrer' },
            }
          : {})}
      >
        <Text style={[styles.text, textStyle]}>
          Developed by{' '}
          <Text style={{ color: '#E53935' }}>❤️</Text>
          {' '}
          <Text style={[styles.link, linkStyle]}>
            Ameyy Digital Services
          </Text>
        </Text>
        <Ionicons
          name="open-outline"
          size={iconSize}
          color={(linkStyle && linkStyle.color) || COLORS.primary}
          style={styles.icon}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
  },
  legalLinksRow: {
    marginBottom: SPACING.xs + 2,
  },
  touchableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  link: {
    color: COLORS.primary,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  icon: {
    marginLeft: 3,
    marginTop: 1,
  },
});

export default BrandingFooter;
