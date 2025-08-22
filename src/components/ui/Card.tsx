import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { theme } from '../../theme';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'gradient';
  padding?: 'none' | 'small' | 'medium' | 'large';
  margin?: 'none' | 'small' | 'medium' | 'large';
  borderRadius?: 'small' | 'medium' | 'large' | 'extra_large';
  style?: ViewStyle;
  gradient?: {
    colors: string[];
    start?: { x: number; y: number };
    end?: { x: number; y: number };
  };
}

const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'medium',
  margin = 'none',
  borderRadius = 'medium',
  style,
  gradient,
}) => {
  const cardVariant = theme.cardVariants[variant];
  
  // Helper functions for style mapping
  const getPaddingStyle = () => {
    switch (padding) {
      case 'none': return styles.paddingNone;
      case 'small': return styles.paddingSmall;
      case 'medium': return styles.paddingMedium;
      case 'large': return styles.paddingLarge;
      default: return styles.paddingMedium;
    }
  };

  const getMarginStyle = () => {
    switch (margin) {
      case 'none': return styles.marginNone;
      case 'small': return styles.marginSmall;
      case 'medium': return styles.marginMedium;
      case 'large': return styles.marginLarge;
      default: return styles.marginNone;
    }
  };

  const getBorderRadius = () => {
    switch (borderRadius) {
      case 'small': return theme.borderRadius.SMALL;
      case 'medium': return theme.borderRadius.MEDIUM;
      case 'large': return theme.borderRadius.LARGE;
      case 'extra_large': return theme.borderRadius.EXTRA_LARGE;
      default: return theme.borderRadius.MEDIUM;
    }
  };
  
  const cardStyles: ViewStyle = {
    ...styles.base,
    ...getPaddingStyle(),
    ...getMarginStyle(),
    backgroundColor: cardVariant.backgroundColor,
    borderColor: cardVariant.borderColor,
    borderRadius: getBorderRadius(),
    ...style,
  };

  // Apply shadow based on variant
  if (variant === 'elevated') {
    Object.assign(cardStyles, theme.shadows.medium);
  } else if (variant === 'default') {
    Object.assign(cardStyles, theme.shadows.small);
  }

  if (variant === 'gradient' || gradient) {
    const gradientColors = gradient?.colors || theme.gradients.card.colors;
    const gradientStart = gradient?.start || theme.gradients.card.start;
    const gradientEnd = gradient?.end || theme.gradients.card.end;

    return (
      <LinearGradient
        colors={gradientColors}
        start={gradientStart}
        end={gradientEnd}
        style={[cardStyles, { backgroundColor: 'transparent' }]}
      >
        {children}
      </LinearGradient>
    );
  }

  return (
    <View style={cardStyles}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    overflow: 'hidden',
  },
  // Padding variants
  paddingNone: {
    padding: 0,
  },
  paddingSmall: {
    padding: theme.spacing.SMALL,
  },
  paddingMedium: {
    padding: theme.spacing.MEDIUM,
  },
  paddingLarge: {
    padding: theme.spacing.LARGE,
  },
  // Margin variants
  marginNone: {
    margin: 0,
  },
  marginSmall: {
    margin: theme.spacing.SMALL,
  },
  marginMedium: {
    margin: theme.spacing.MEDIUM,
  },
  marginLarge: {
    margin: theme.spacing.LARGE,
  },
});

export default Card;