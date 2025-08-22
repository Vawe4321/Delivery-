import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Text from './Text';
import { theme } from '../../theme';

interface StatusBadgeProps {
  status: 'online' | 'offline' | 'busy' | 'available' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  size?: 'small' | 'medium' | 'large';
  variant?: 'filled' | 'outlined' | 'dot';
  customText?: string;
  style?: ViewStyle;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'medium',
  variant = 'filled',
  customText,
  style,
}) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'online':
        return {
          color: theme.colors.SUCCESS,
          text: customText || 'Online',
          lightColor: theme.colors.SUCCESS_LIGHT,
        };
      case 'offline':
        return {
          color: theme.colors.TEXT_GRAY,
          text: customText || 'Offline',
          lightColor: '#F5F5F5',
        };
      case 'busy':
        return {
          color: theme.colors.WARNING,
          text: customText || 'Busy',
          lightColor: theme.colors.WARNING_LIGHT,
        };
      case 'available':
        return {
          color: theme.colors.ORDER_AVAILABLE,
          text: customText || 'Available',
          lightColor: theme.colors.INFO_LIGHT,
        };
      case 'accepted':
        return {
          color: theme.colors.ORDER_ACCEPTED,
          text: customText || 'Accepted',
          lightColor: theme.colors.SUCCESS_LIGHT,
        };
      case 'in_progress':
        return {
          color: theme.colors.ORDER_IN_PROGRESS,
          text: customText || 'In Progress',
          lightColor: theme.colors.WARNING_LIGHT,
        };
      case 'completed':
        return {
          color: theme.colors.ORDER_COMPLETED,
          text: customText || 'Completed',
          lightColor: theme.colors.SUCCESS_LIGHT,
        };
      case 'cancelled':
        return {
          color: theme.colors.ORDER_CANCELLED,
          text: customText || 'Cancelled',
          lightColor: theme.colors.ERROR_LIGHT,
        };
      default:
        return {
          color: theme.colors.TEXT_GRAY,
          text: customText || 'Unknown',
          lightColor: '#F5F5F5',
        };
    }
  };

  const statusConfig = getStatusConfig();

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          paddingHorizontal: theme.spacing.SMALL,
          paddingVertical: theme.spacing.EXTRA_SMALL,
          borderRadius: theme.borderRadius.SMALL,
        };
      case 'medium':
        return {
          paddingHorizontal: theme.spacing.MEDIUM,
          paddingVertical: theme.spacing.SMALL,
          borderRadius: theme.borderRadius.MEDIUM,
        };
      case 'large':
        return {
          paddingHorizontal: theme.spacing.LARGE,
          paddingVertical: theme.spacing.MEDIUM,
          borderRadius: theme.borderRadius.LARGE,
        };
      default:
        return {
          paddingHorizontal: theme.spacing.MEDIUM,
          paddingVertical: theme.spacing.SMALL,
          borderRadius: theme.borderRadius.MEDIUM,
        };
    }
  };

  const getVariantStyles = (): ViewStyle => {
    const sizeStyles = getSizeStyles();
    
    switch (variant) {
      case 'filled':
        return {
          ...sizeStyles,
          backgroundColor: statusConfig.color,
        };
      case 'outlined':
        return {
          ...sizeStyles,
          backgroundColor: theme.colors.TRANSPARENT,
          borderWidth: 1,
          borderColor: statusConfig.color,
        };
      case 'dot':
        return {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: theme.colors.TRANSPARENT,
        };
      default:
        return {
          ...sizeStyles,
          backgroundColor: statusConfig.color,
        };
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'filled':
        return theme.colors.WHITE;
      case 'outlined':
        return statusConfig.color;
      case 'dot':
        return theme.colors.TEXT_PRIMARY;
      default:
        return theme.colors.WHITE;
    }
  };

  const getTextSize = () => {
    switch (size) {
      case 'small':
        return 'caption' as const;
      case 'medium':
        return 'body' as const;
      case 'large':
        return 'body' as const;
      default:
        return 'body' as const;
    }
  };

  const badgeStyles: ViewStyle = {
    ...styles.base,
    ...getVariantStyles(),
    ...style,
  };

  if (variant === 'dot') {
    return (
      <View style={badgeStyles}>
        <View
          style={[
            styles.dot,
            {
              backgroundColor: statusConfig.color,
              width: size === 'small' ? 6 : size === 'large' ? 10 : 8,
              height: size === 'small' ? 6 : size === 'large' ? 10 : 8,
            },
          ]}
        />
        <Text
          variant={getTextSize()}
          color="TEXT_PRIMARY"
          weight="medium"
          style={styles.dotText}
        >
          {statusConfig.text}
        </Text>
      </View>
    );
  }

  return (
    <View style={badgeStyles}>
      <Text
        variant={getTextSize()}
        weight="medium"
        style={{ color: getTextColor() }}
      >
        {statusConfig.text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    borderRadius: 50,
    marginRight: theme.spacing.SMALL,
  },
  dotText: {
    flex: 0,
  },
});

export default StatusBadge;