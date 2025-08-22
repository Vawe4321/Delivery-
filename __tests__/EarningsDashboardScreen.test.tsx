/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import EarningsDashboardScreen from '../src/screens/earnings/EarningsDashboardScreen';

// Mock react-native-linear-gradient
jest.mock('react-native-linear-gradient', () => {
  const { View } = require('react-native');
  return function LinearGradient(props: any) {
    return React.createElement(View, props);
  };
});

test('EarningsDashboardScreen renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<EarningsDashboardScreen />);
  });
}); 