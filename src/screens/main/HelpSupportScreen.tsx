import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, FONTS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants';

const HelpSupportScreen: React.FC = () => {
  const navigation = useNavigation();

  const faqItems = [
    {
      id: '1',
      question: 'How to resolve ordering issues?',
      onPress: () => console.log('Ordering issues FAQ pressed'),
    },
    {
      id: '2',
      question: 'Where can I check delivery-related doubts?',
      onPress: () => console.log('Delivery doubts FAQ pressed'),
    },
    {
      id: '3',
      question: 'How to update profile details?',
      onPress: () => console.log('Profile update FAQ pressed'),
    },
    {
      id: '4',
      question: 'What to do in case of delivery delays?',
      onPress: () => console.log('Delivery delays FAQ pressed'),
    },
    {
      id: '5',
      question: 'Urgent help needed – how to contact support?',
      onPress: () => console.log('Urgent help FAQ pressed'),
    },
  ];

  const FAQItem = ({ 
    question, 
    onPress 
  }: { 
    question: string; 
    onPress: () => void;
  }) => (
    <TouchableOpacity style={styles.faqItem} onPress={onPress}>
      <View style={styles.faqContent}>
        <View style={styles.questionContainer}>
          <Icon name="help-outline" size={20} color={COLORS.ACCENT_MINT} style={styles.questionIcon} />
          <Text style={styles.questionText}>{question}</Text>
        </View>
        <Icon name="chevron-right" size={20} color={COLORS.TEXT_GRAY} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* FAQ Section */}
        <View style={styles.faqSection}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          <View style={styles.faqList}>
            {faqItems.map((item) => (
              <FAQItem
                key={item.id}
                question={item.question}
                onPress={item.onPress}
              />
            ))}
          </View>
        </View>

        {/* Contact Support Section */}
        <View style={styles.contactSection}>
          <Text style={styles.sectionTitle}>Need More Help?</Text>
          
          <TouchableOpacity style={styles.contactCard}>
            <View style={styles.contactContent}>
              <View style={styles.contactLeft}>
                <View style={styles.contactIconContainer}>
                  <Icon name="chat" size={20} color={COLORS.WHITE} />
                </View>
                <View style={styles.contactText}>
                  <Text style={styles.contactTitle}>Live Chat Support</Text>
                  <Text style={styles.contactSubtitle}>Chat with our support team</Text>
                </View>
              </View>
              <Icon name="chevron-right" size={20} color={COLORS.TEXT_GRAY} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactCard}>
            <View style={styles.contactContent}>
              <View style={styles.contactLeft}>
                <View style={styles.contactIconContainer}>
                  <Icon name="phone" size={20} color={COLORS.WHITE} />
                </View>
                <View style={styles.contactText}>
                  <Text style={styles.contactTitle}>Call Support</Text>
                  <Text style={styles.contactSubtitle}>1800-123-4567 (24/7)</Text>
                </View>
              </View>
              <Icon name="chevron-right" size={20} color={COLORS.TEXT_GRAY} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactCard}>
            <View style={styles.contactContent}>
              <View style={styles.contactLeft}>
                <View style={styles.contactIconContainer}>
                  <Icon name="email" size={20} color={COLORS.WHITE} />
                </View>
                <View style={styles.contactText}>
                  <Text style={styles.contactTitle}>Email Support</Text>
                  <Text style={styles.contactSubtitle}>support@deliverypartner.com</Text>
                </View>
              </View>
              <Icon name="chevron-right" size={20} color={COLORS.TEXT_GRAY} />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.MEDIUM,
    paddingTop: SPACING.LARGE,
    backgroundColor: COLORS.WHITE,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.CARD_SHADOW,
  },
  headerTitle: {
    fontSize: FONT_SIZES.TITLE,
    fontFamily: FONTS.BOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  content: {
    flex: 1,
  },
  faqSection: {
    padding: SPACING.MEDIUM,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.BOLD,
    color: COLORS.BLACK,
    marginBottom: SPACING.MEDIUM,
  },
  faqList: {
    backgroundColor: COLORS.WHITE,
  },
  faqItem: {
    backgroundColor: COLORS.WHITE,
    marginBottom: SPACING.SMALL,
    borderRadius: BORDER_RADIUS.MEDIUM,
    elevation: 1,
    shadowColor: COLORS.SHADOW_DARK,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  faqContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.MEDIUM,
  },
  questionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  questionIcon: {
    marginRight: SPACING.SMALL,
  },
  questionText: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.BLACK,
    flex: 1,
  },
  contactSection: {
    padding: SPACING.MEDIUM,
    paddingTop: 0,
  },
  contactCard: {
    backgroundColor: COLORS.WHITE,
    marginBottom: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    elevation: 1,
    shadowColor: COLORS.SHADOW_DARK,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  contactContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.MEDIUM,
  },
  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  contactIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.ACCENT_MINT,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.MEDIUM,
  },
  contactText: {
    flex: 1,
  },
  contactTitle: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.BOLD,
    color: COLORS.BLACK,
  },
  contactSubtitle: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_GRAY,
    marginTop: 2,
  },
});

export default HelpSupportScreen;