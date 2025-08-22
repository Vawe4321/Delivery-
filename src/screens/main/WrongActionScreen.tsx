import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { Text } from '../../components/ui';
import { COLORS, SPACING } from '../../constants';

const WrongActionScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      <View style={styles.header}>
        <Text variant="heading" weight="bold" color="TEXT_PRIMARY">Wrong Action</Text>
      </View>
      <View style={styles.content}>
        <Text variant="body" color="TEXT_SECONDARY" align="center">
          Wrong Action screen content will be implemented here.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.WHITE },
  header: { paddingHorizontal: SPACING.LARGE, paddingTop: SPACING.LARGE, paddingBottom: SPACING.MEDIUM, backgroundColor: COLORS.WHITE, borderBottomWidth: 1, borderBottomColor: COLORS.CARD_SHADOW },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: SPACING.LARGE },
});

export default WrongActionScreen;