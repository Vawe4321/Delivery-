import React from 'react';
import {
  Switch as RNSwitch,
  View,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Text from './Text';
import { theme } from '../../theme';

interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  label?: string;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
  style?: ViewStyle;
}

const Switch: React.FC<SwitchProps> = ({
  value,
  onValueChange,
  label,
  disabled = false,
  size = 'medium',
  style,
}) => {
  const getSizeConfig = () => {
    switch (size) {
      case 'small':
        return { transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] };
      case 'medium':
        return { transform: [{ scaleX: 1 }, { scaleY: 1 }] };
      case 'large':
        return { transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] };
      default:
        return { transform: [{ scaleX: 1 }, { scaleY: 1 }] };
    }
  };

  const containerStyles: ViewStyle = {
    ...styles.container,
    ...style,
  };

  return (
    <View style={containerStyles}>
      {label && (
        <Text
          variant="body"
          color={disabled ? 'TEXT_DISABLED' : 'TEXT_PRIMARY'}
          weight="medium"
          style={styles.label}
        >
          {label}
        </Text>
      )}
      <RNSwitch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        trackColor={{
          false: theme.colors.CARD_SHADOW,
          true: theme.colors.ACCENT_MINT,
        }}
        thumbColor={value ? theme.colors.WHITE : theme.colors.WHITE}
        ios_backgroundColor={theme.colors.CARD_SHADOW}
        style={getSizeConfig()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.SMALL,
  },
  label: {
    flex: 1,
    marginRight: theme.spacing.MEDIUM,
  },
});

export default Switch;