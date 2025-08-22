import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { theme } from '../../theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'success' | 'warning' | 'error';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  gradient?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  fullWidth = false,
  gradient = false,
  icon,
  iconPosition = 'left',
  style,
  textStyle,
}) => {
  const buttonVariant = theme.buttonVariants[variant];
  const isDisabled = disabled || loading;

  const buttonStyles: ViewStyle = {
    ...styles.base,
    ...styles[size],
    backgroundColor: isDisabled ? theme.colors.TEXT_GRAY : buttonVariant.backgroundColor,
    borderColor: isDisabled ? theme.colors.TEXT_GRAY : buttonVariant.borderColor,
    width: fullWidth ? '100%' : 'auto',
    ...style,
  };

  const textStyles: TextStyle = {
    ...styles.text,
    ...styles[`${size}Text`],
    color: isDisabled ? theme.colors.WHITE : buttonVariant.textColor,
    ...textStyle,
  };

  const renderContent = () => (
    <View style={styles.content}>
      {loading && <ActivityIndicator size="small" color={textStyles.color} style={styles.loader} />}
      {!loading && icon && iconPosition === 'left' && <View style={styles.iconLeft}>{icon}</View>}
      <Text style={textStyles}>{title}</Text>
      {!loading && icon && iconPosition === 'right' && <View style={styles.iconRight}>{icon}</View>}
    </View>
  );

  if (gradient && variant === 'primary' && !isDisabled) {
    return (
      <TouchableOpacity onPress={onPress} disabled={isDisabled} activeOpacity={0.8}>
        <LinearGradient
          colors={theme.gradients.accent.colors}
          start={theme.gradients.accent.start}
          end={theme.gradients.accent.end}
          style={[buttonStyles, { backgroundColor: 'transparent' }]}
        >
          {renderContent()}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
    >
      {renderContent()}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: theme.borderRadius.MEDIUM,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    ...theme.shadows.small,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
    textAlign: 'center',
  },
  loader: {
    marginRight: theme.spacing.SMALL,
  },
  iconLeft: {
    marginRight: theme.spacing.SMALL,
  },
  iconRight: {
    marginLeft: theme.spacing.SMALL,
  },
  // Size variants
  small: {
    paddingHorizontal: theme.spacing.MEDIUM,
    paddingVertical: theme.spacing.SMALL,
    minHeight: 36,
  },
  medium: {
    paddingHorizontal: theme.spacing.LARGE,
    paddingVertical: theme.spacing.MEDIUM,
    minHeight: 48,
  },
  large: {
    paddingHorizontal: theme.spacing.EXTRA_LARGE,
    paddingVertical: theme.spacing.LARGE,
    minHeight: 56,
  },
  // Text size variants
  smallText: {
    fontSize: theme.fontSizes.SMALL,
  },
  mediumText: {
    fontSize: theme.fontSizes.MEDIUM,
  },
  largeText: {
    fontSize: theme.fontSizes.LARGE,
  },
});

export default Button;