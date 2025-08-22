import React from 'react';
import { StackHeaderProps } from '@react-navigation/stack';
import Header from '../components/ui/Header';

/**
 * A wrapper component so we can plug our design-system Header into
 * React Navigation's stack navigator. Using this component in
 * screenOptions means every screen in the stack will automatically get
 * the same top-navigation bar with perfect alignment.
 */
const CustomHeader: React.FC<StackHeaderProps> = ({ navigation, route, options, back }) => {
  // Prefer headerTitle -> title -> route name (last resort)
  let resolvedTitle: string;
  if (typeof options.headerTitle === 'string') {
    resolvedTitle = options.headerTitle;
  } else if (typeof options.title === 'string') {
    resolvedTitle = options.title;
  } else {
    resolvedTitle = route.name;
  }

  return (
    <Header
      title={resolvedTitle}
      onBackPress={navigation.goBack}
      showBackButton={Boolean(back)}
    />
  );
};

export default CustomHeader;
