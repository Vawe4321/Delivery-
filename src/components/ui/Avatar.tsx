import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  ViewStyle,
  ImageStyle,
} from 'react-native';
import Text from './Text';
import { theme } from '../../theme';

interface AvatarProps {
  source?: { uri: string } | number;
  name?: string;
  size?: 'small' | 'medium' | 'large' | 'extra_large';
  style?: ViewStyle;
  showBorder?: boolean;
  borderColor?: string;
}

const Avatar: React.FC<AvatarProps> = ({
  source,
  name,
  size = 'medium',
  style,
  showBorder = false,
  borderColor = theme.colors.ACCENT_MINT,
}) => {
  const getSizeConfig = () => {
    switch (size) {
      case 'small':
        return { width: 32, height: 32, fontSize: theme.fontSizes.SMALL };
      case 'medium':
        return { width: 48, height: 48, fontSize: theme.fontSizes.MEDIUM };
      case 'large':
        return { width: 64, height: 64, fontSize: theme.fontSizes.LARGE };
      case 'extra_large':
        return { width: 96, height: 96, fontSize: theme.fontSizes.HEADING };
      default:
        return { width: 48, height: 48, fontSize: theme.fontSizes.MEDIUM };
    }
  };

  const sizeConfig = getSizeConfig();

  const getInitials = (fullName: string) => {
    return fullName
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const containerStyles: ViewStyle = {
    ...styles.container,
    width: sizeConfig.width,
    height: sizeConfig.height,
    borderRadius: sizeConfig.width / 2,
    borderWidth: showBorder ? 2 : 0,
    borderColor: showBorder ? borderColor : 'transparent',
    ...style,
  };

  const imageStyles: ImageStyle = {
    width: sizeConfig.width,
    height: sizeConfig.height,
    borderRadius: sizeConfig.width / 2,
  };

  if (source) {
    return (
      <View style={containerStyles}>
        <Image source={source} style={imageStyles} />
      </View>
    );
  }

  return (
    <View style={[containerStyles, styles.placeholder]}>
      <Text
        variant="body"
        weight="medium"
        color="WHITE"
        style={{ fontSize: sizeConfig.fontSize }}
      >
        {name ? getInitials(name) : '?'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  placeholder: {
    backgroundColor: theme.colors.LOGO_GREEN,
  },
});

export default Avatar;