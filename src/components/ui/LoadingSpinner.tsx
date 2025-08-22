import React from 'react';
import {
  View,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Text from './Text';
import { theme } from '../../theme';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  color?: string;
  text?: string;
  overlay?: boolean;
  style?: ViewStyle;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'large',
  color = theme.colors.ACCENT_MINT,
  text,
  overlay = false,
  style,
}) => {
  const containerStyles: ViewStyle = {
    ...styles.container,
    ...(overlay ? styles.overlay : {}),
    ...style,
  };

  return (
    <View style={containerStyles}>
      <ActivityIndicator size={size} color={color} />
      {text && (
        <Text
          variant="body"
          color="TEXT_SECONDARY"
          align="center"
          style={styles.text}
        >
          {text}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.LARGE,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.OVERLAY_LIGHT,
    zIndex: 1000,
  },
  text: {
    marginTop: theme.spacing.MEDIUM,
  },
});

export default LoadingSpinner;