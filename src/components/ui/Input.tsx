import React, { useState } from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
} from 'react-native';
import { theme } from '../../theme';

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  multiline?: boolean;
  numberOfLines?: number;
  maxLength?: number;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
  style?: ViewStyle;
  inputStyle?: TextStyle;
  variant?: 'default' | 'outlined' | 'filled';
}

const Input: React.FC<InputProps> = ({
  value,
  onChangeText,
  placeholder,
  label,
  error,
  disabled = false,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  multiline = false,
  numberOfLines = 1,
  maxLength,
  leftIcon,
  rightIcon,
  onRightIconPress,
  style,
  inputStyle,
  variant = 'default',
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const getInputVariant = () => {
    if (error) return theme.inputVariants.error;
    if (isFocused) return theme.inputVariants.focused;
    return theme.inputVariants.default;
  };

  const inputVariant = getInputVariant();

  const containerStyles: ViewStyle = {
    ...styles.container,
    ...style,
  };

  const inputContainerStyles: ViewStyle = {
    ...styles.inputContainer,
    backgroundColor: disabled ? theme.colors.CARD_SHADOW : inputVariant.backgroundColor,
    borderColor: disabled ? theme.colors.TEXT_GRAY : inputVariant.borderColor,
    opacity: disabled ? 0.6 : 1,
  };

  const textInputStyles: TextStyle = {
    ...styles.textInput,
    color: disabled ? theme.colors.TEXT_GRAY : inputVariant.textColor,
    ...inputStyle,
  };

  return (
    <View style={containerStyles}>
      {label && <Text style={styles.label}>{label}</Text>}
      
      <View style={inputContainerStyles}>
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        
        <TextInput
          style={textInputStyles}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={inputVariant.placeholderColor}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          multiline={multiline}
          numberOfLines={numberOfLines}
          maxLength={maxLength}
          editable={!disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        
        {rightIcon && (
          <TouchableOpacity
            style={styles.rightIcon}
            onPress={onRightIconPress}
            disabled={!onRightIconPress}
          >
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
      
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.MEDIUM,
  },
  label: {
    fontSize: theme.fontSizes.MEDIUM,
    fontWeight: '600',
    color: theme.colors.TEXT_PRIMARY,
    marginBottom: theme.spacing.SMALL,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: theme.borderRadius.MEDIUM,
    paddingHorizontal: theme.spacing.MEDIUM,
    minHeight: 48,
    ...theme.shadows.small,
  },
  textInput: {
    flex: 1,
    fontSize: theme.fontSizes.MEDIUM,
    paddingVertical: theme.spacing.SMALL,
  },
  leftIcon: {
    marginRight: theme.spacing.SMALL,
  },
  rightIcon: {
    marginLeft: theme.spacing.SMALL,
    padding: theme.spacing.EXTRA_SMALL,
  },
  errorText: {
    fontSize: theme.fontSizes.SMALL,
    color: theme.colors.ERROR,
    marginTop: theme.spacing.EXTRA_SMALL,
    marginLeft: theme.spacing.EXTRA_SMALL,
  },
});

export default Input;