import React from 'react';
import {
  Text as RNText,
  StyleSheet,
  TextStyle,
} from 'react-native';
import { theme } from '../../theme';

interface TextProps {
  children: React.ReactNode;
  variant?: 'display' | 'heading' | 'title' | 'body' | 'caption' | 'label';
  weight?: 'light' | 'regular' | 'medium' | 'bold';
  color?: keyof typeof theme.colors;
  align?: 'left' | 'center' | 'right' | 'justify';
  numberOfLines?: number;
  style?: TextStyle;
}

const Text: React.FC<TextProps> = ({
  children,
  variant = 'body',
  weight = 'regular',
  color = 'TEXT_PRIMARY',
  align = 'left',
  numberOfLines,
  style,
}) => {
  const getVariantStyle = (): TextStyle => {
    switch (variant) {
      case 'display':
        return {
          fontSize: theme.fontSizes.DISPLAY,
          lineHeight: theme.fontSizes.DISPLAY * 1.2,
        };
      case 'heading':
        return {
          fontSize: theme.fontSizes.HEADING,
          lineHeight: theme.fontSizes.HEADING * 1.3,
        };
      case 'title':
        return {
          fontSize: theme.fontSizes.TITLE,
          lineHeight: theme.fontSizes.TITLE * 1.4,
        };
      case 'body':
        return {
          fontSize: theme.fontSizes.MEDIUM,
          lineHeight: theme.fontSizes.MEDIUM * 1.5,
        };
      case 'caption':
        return {
          fontSize: theme.fontSizes.SMALL,
          lineHeight: theme.fontSizes.SMALL * 1.4,
        };
      case 'label':
        return {
          fontSize: theme.fontSizes.EXTRA_SMALL,
          lineHeight: theme.fontSizes.EXTRA_SMALL * 1.3,
          textTransform: 'uppercase',
          letterSpacing: 0.5,
        };
      default:
        return {
          fontSize: theme.fontSizes.MEDIUM,
          lineHeight: theme.fontSizes.MEDIUM * 1.5,
        };
    }
  };

  const getWeightStyle = (): TextStyle => {
    switch (weight) {
      case 'light':
        return { fontWeight: '300' };
      case 'regular':
        return { fontWeight: '400' };
      case 'medium':
        return { fontWeight: '500' };
      case 'bold':
        return { fontWeight: '700' };
      default:
        return { fontWeight: '400' };
    }
  };

  const textStyles: TextStyle = {
    ...styles.base,
    ...getVariantStyle(),
    ...getWeightStyle(),
    color: theme.colors[color],
    textAlign: align,
    ...style,
  };

  return (
    <RNText style={textStyles} numberOfLines={numberOfLines}>
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  base: {
    fontFamily: theme.fonts.REGULAR,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});

export default Text;