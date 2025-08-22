import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, ScrollView, TouchableOpacity } from 'react-native';
import { Text } from '../../components/ui';
import { COLORS, SPACING } from '../../constants';

type Language = 'english' | 'hindi' | 'telugu';

const LegalScreen: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('english');

  const renderLanguageButton = (language: Language, label: string) => (
    <TouchableOpacity
      style={[
        styles.languageButton,
        selectedLanguage === language && styles.selectedLanguageButton
      ]}
      onPress={() => setSelectedLanguage(language)}
    >
             <Text
         variant="body"
         color={selectedLanguage === language ? "WHITE" : "BLACK"}
         weight={selectedLanguage === language ? "bold" : "normal"}
       >
         {label}
       </Text>
    </TouchableOpacity>
  );

  const renderContent = () => {
    switch (selectedLanguage) {
      case 'hindi':
        return (
          <View style={styles.content}>
                         <Text variant="body" color="BLACK" style={styles.paragraph}>
               यह समझौता, अनुलग्नक, नियम और शर्तें और गोपनीयता नीति आपके और हमारे बीच पूर्ण समझौता बनाते हैं। आप इस समझौते को स्वीकार करते हैं जब आप:
             </Text>
            
                         <View style={styles.listContainer}>
               <Text variant="body" color="BLACK" style={styles.listItem}>
                 1. नीचे "स्वीकार करें" बटन पर क्लिक करें, या
               </Text>
               <Text variant="body" color="BLACK" style={styles.listItem}>
                 2. इस मोबाइल ऐप का उपयोग करें,
               </Text>
             </View>
            
                         <Text variant="body" color="BLACK" style={styles.paragraph}>
               यदि आप इस समझौते की शर्तों से सहमत नहीं हैं तो इस मोबाइल ऐप का उपयोग न करें।
             </Text>
             
             <Text variant="heading" weight="bold" color="BLACK" style={styles.sectionTitle}>
               1) सेवाएं
             </Text>
             
             <Text variant="body" color="BLACK" style={styles.subsectionTitle}>
               क) स्विगी पर आप क्या सेवाएं प्रदान करेंगे?
             </Text>
             
             <Text variant="body" color="BLACK" style={styles.paragraph}>
               आप:
             </Text>
            
                         <View style={styles.listContainer}>
               <Text variant="body" color="BLACK" style={styles.listItem}>
                 क. ग्राहकों को पिक-अप और डिलीवरी सेवाएं प्रदान करेंगे।
               </Text>
               <Text variant="body" color="BLACK" style={styles.listItem}>
                 ख. समय-समय पर ग्राहकों द्वारा अनुरोधित समान सेवाएं प्रदान करेंगे जो खाद्य डिलीवरी से संबंधित हो सकती हैं या नहीं भी।
               </Text>
             </View>
             
             <Text variant="body" color="BLACK" style={styles.note}>
               ध्यान दें:
             </Text>
            
                         <View style={styles.listContainer}>
               <Text variant="body" color="BLACK" style={styles.listItem}>
                 क. आप सभी सेवाएं कानून के अनुसार और अनुलग्नक 1 में सूचीबद्ध कर्तव्यों के अनुसार ग्राहकों को प्रदान करेंगे।
               </Text>
               <Text variant="body" color="BLACK" style={styles.listItem}>
                 ख. आप तय करते हैं कि आप कितने समय के लिए इस मोबाइल ऐप में लॉग इन करके सेवाएं प्रदान करेंगे।
               </Text>
             </View>
             
             <Text variant="body" color="BLACK" style={styles.subsectionTitle}>
               ख) स्विगी आपको क्या सेवाएं प्रदान करेगा?
             </Text>
             
             <Text variant="body" color="BLACK" style={styles.paragraph}>
               हम ग्राहकों और आपके बीच मध्यस्थ के रूप में कार्य करके सुविधा सेवाएं प्रदान करेंगे। इस उद्देश्य के लिए, आपको इस एप्लिकेशन तक पहुंच की अनुमति दी जाएगी जो स्विगी प्लेटफॉर्म के माध्यम से ग्राहकों को आपकी पिक-अप और डिलीवरी सेवाओं के प्रावधान को सुविधाजनक बनाने के लिए उपयोग की जाती है।
             </Text>
            
                         <Text variant="heading" weight="bold" color="BLACK" style={styles.sectionTitle}>
               2) मूल्य निर्धारण और मुआवजा
             </Text>
             
             <Text variant="body" color="BLACK" style={styles.subsectionTitle}>
               क) आपकी सेवाओं के लिए आपको क्या भुगतान किया जाएगा?
             </Text>
            
                         <View style={styles.listContainer}>
               <Text variant="body" color="BLACK" style={styles.listItem}>
                 i. आप ग्राहकों से "डिलीवरी शुल्क" प्राप्त करेंगे। हम आपकी ओर से यह शुल्क एकत्र करेंगे। हम आपको यह शुल्क हर सप्ताह लागू करों (यदि कोई हो) घटाने के बाद भुगतान करेंगे।
               </Text>
               <Text variant="body" color="BLACK" style={styles.listItem}>
                 ii. डिलीवरी शुल्क की गणना विभिन्न डेटा का उपयोग करके की जाती है, जैसे कि तय की गई दूरी, लिया गया समय, ऑर्डर का मूल्य, और अन्य कारक।
               </Text>
               <Text variant="body" color="BLACK" style={styles.listItem}>
                 iii. आप हमारे प्रोत्साहन कार्यक्रम के अनुसार प्रोत्साहन और बोनस के लिए भी पात्र होंगे।
               </Text>
             </View>
             
             <Text variant="body" color="BLACK" style={styles.paragraph}>
               इस समझौते को स्वीकार करके, आप स्वीकार करते हैं कि आपने उपरोक्त सभी नियमों और शर्तों को पढ़ा, समझा और उनसे बंधे रहने के लिए सहमत हैं।
             </Text>
          </View>
        );
        
      case 'telugu':
                 return (
           <View style={styles.content}>
             <Text variant="body" color="BLACK" style={styles.paragraph}>
               ఈ ఒప్పందం, అనుబంధాలు, నిబంధనలు మరియు షరతులు మరియు గోప్యతా విధానం మీ మరియు మా మధ్య పూర్తి ఒప్పందాన్ని ఏర్పరుస్తాయి. మీరు ఈ ఒప్పందాన్ని ఎప్పుడు అంగీకరిస్తారు:
             </Text>
            
            <View style={styles.listContainer}>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                1. క్రింద "అంగీకరించు" బటన్‌పై క్లిక్ చేయండి, లేదా
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                2. ఈ మొబైల్ యాప్‌ని ఉపయోగించండి,
              </Text>
            </View>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              మీరు ఈ ఒప్పందం యొక్క నిబంధనలతో ఏకీభవించకపోతే ఈ మొబైల్ యాప్‌ని ఉపయోగించవద్దు.
            </Text>
            
            <Text variant="heading" weight="bold" color="BLACK" style={styles.sectionTitle}>
              1) సేవలు
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.subsectionTitle}>
              అ) స్విగ్గీలో మీరు ఏమి సేవలు అందిస్తారు?
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              మీరు:
            </Text>
            
            <View style={styles.listContainer}>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                అ. వినియోగదారులకు పికప్ మరియు డెలివరీ సేవలు అందించండి.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                ఆ. వినియోగదారుల నుండి సమయానికి సమయానికి అభ్యర్థించబడిన ఇలాంటి సేవలను అందించండి, ఇవి ఆహార డెలివరీకి సంబంధించి ఉండవచ్చు లేదా ఉండకపోవచ్చు.
              </Text>
            </View>
            
            <Text variant="body" color="BLACK" style={styles.note}>
              గమనిక:
            </Text>
            
            <View style={styles.listContainer}>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                అ. మీరు చట్టం ప్రకారం మరియు అనుబంధం 1లో జాబితా చేయబడినవి మరియు చేయకూడనివి ప్రకారం వినియోగదారులకు అన్ని సేవలు అందిస్తారు.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                ఆ. మీరు ఈ మొబైల్ యాప్‌లో లాగిన్ అయి సేవలు అందించడానికి ఎంత సమయం ఉపయోగించాలో నిర్ణయించుకోండి.
              </Text>
            </View>
            
            <Text variant="body" color="BLACK" style={styles.subsectionTitle}>
              ఆ) స్విగ్గీ మీకు ఏమి సేవలు అందిస్తుంది?
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              మేము వినియోగదారుల మరియు మీ మధ్య మధ్యవర్తిగా పనిచేస్తూ సౌకర్య సేవలు అందిస్తాము. ఈ ప్రయోజనం కోసం, మీకు ఈ అప్లికేషన్‌కు ప్రాప్యత ఇవ్వబడుతుంది, ఇది స్విగ్గీ ప్లాట్‌ఫారమ్ ద్వారా వినియోగదారులకు మీ పికప్ మరియు డెలివరీ సేవల అందింపును సులభతరం చేయడానికి ఉపయోగించబడుతుంది.
            </Text>
            
            <Text variant="heading" weight="bold" color="BLACK" style={styles.sectionTitle}>
              2) ధర నిర్ధారణ మరియు పరిహారం
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.subsectionTitle}>
              అ) మీ సేవలకు మీకు ఎంత చెల్లించబడుతుంది?
            </Text>
            
            <View style={styles.listContainer}>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                i. మీరు వినియోగదారుల నుండి "డెలివరీ ఫీజు" అందుకుంటారు. మేము మీ తరపున ఈ ఫీజును వసూలు చేస్తాము. మేము మీకు ఈ ఫీజును వారానికి ఒకసారి చెల్లిస్తాము.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                ii. డెలివరీ ఫీజు వివిధ డేటా ఉపయోగించి లెక్కించబడుతుంది, అంటే ప్రయాణించిన దూరం, తీసుకున్న సమయం, ఆర్డర్ విలువ మరియు ఇతర కారకాలు.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                iii. మీరు మా ప్రోత్సాహక కార్యక్రమం ప్రకారం ప్రోత్సాహకాలు మరియు బోనస్‌లకు కూడా అర్హులు.
              </Text>
            </View>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              ఈ ఒప్పందాన్ని అంగీకరించడం ద్వారా, మీరు పైన పేర్కొన్న అన్ని నిబంధనలు మరియు షరతులను చదివి, అర్థం చేసుకుని, వాటికి కట్టుబడి ఉండడానికి అంగీకరిస్తున్నారని మీరు ఒప్పుకుంటారు.
            </Text>
          </View>
        );
        
      default:
        return (
          <View style={styles.content}>
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              This agreement, the Annexures, the Terms & Conditions and the Privacy Policy form the entire agreement between you and us. You accept this agreement when you:
            </Text>
            
            <View style={styles.listContainer}>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                1. click the "accept" button below, or
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                2. use this mobile app,
              </Text>
            </View>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              Do not use this mobile app if you do not agree to the terms of this agreement.
            </Text>
            
            <Text variant="heading" weight="bold" color="BLACK" style={styles.sectionTitle}>
              1) Services
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.subsectionTitle}>
              a) What services will you provide on Swiggy?
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              You will:
            </Text>
            
            <View style={styles.listContainer}>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                a. provide pick-up and delivery services to the customers.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                b. provide similar services which may or may not be related to food delivery requested by the customers from time to time.
              </Text>
            </View>
            
            <Text variant="body" color="BLACK" style={styles.note}>
              Note:
            </Text>
            
            <View style={styles.listContainer}>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                a. You will perform all services to the customers according to law and the dos and donts listed in Annexure 1.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                b. You decide the time for which you log in to this mobile app to provide the services.
              </Text>
            </View>
            
            <Text variant="body" color="BLACK" style={styles.subsectionTitle}>
              b) What services will Swiggy provide to you?
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              We will provide facilitation services by acting as an intermediary between you and the customers. For this purpose, you shall be granted permission to access this application which is used for facilitating the provision of your pick-up and delivery services to the customers through Swiggy Platform.
            </Text>
            
            <Text variant="heading" weight="bold" color="BLACK" style={styles.sectionTitle}>
              2) Pricing and Compensation
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.subsectionTitle}>
              a) What will you be paid for your services?
            </Text>
            
            <View style={styles.listContainer}>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                i. You will receive "Delivery Fees" from the customers. We will collect this fee on your behalf. We will pay you this fee every week after subtracting applicable taxes (if any). We may also subtract amounts we are allowed to subtract under Clause 5(e) or other parts of this Agreement.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                ii. The Delivery Fees is calculated using different data, such as distance covered, time taken, order value, and other factors as determined by us from time to time.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                iii. You will also be eligible for incentives and bonuses as per our incentive program, which may vary from time to time.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                iv. All payments will be made to your registered bank account or through other payment methods as approved by us.
              </Text>
            </View>
            
            <Text variant="body" color="BLACK" style={styles.subsectionTitle}>
              b) When will you be paid?
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              Payments will be processed weekly, typically within 3-5 business days after the end of the payment cycle. Any delays in payment processing will be communicated to you through the app or other official channels.
            </Text>
            
            <Text variant="heading" weight="bold" color="BLACK" style={styles.sectionTitle}>
              3) Your Responsibilities
            </Text>
            
            <View style={styles.listContainer}>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                a. You must maintain the highest standards of service quality and customer satisfaction.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                b. You must follow all applicable laws, regulations, and safety guidelines while providing services.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                c. You must maintain proper documentation and records as required by law.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                d. You must ensure the safety and security of all orders in your possession.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                e. You must report any issues or incidents immediately through the app or our support channels.
              </Text>
            </View>
            
            <Text variant="heading" weight="bold" color="BLACK" style={styles.sectionTitle}>
              4) Our Responsibilities
            </Text>
            
            <View style={styles.listContainer}>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                a. We will provide you with access to the Swiggy platform and necessary tools.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                b. We will process payments and handle customer billing on your behalf.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                c. We will provide customer support and handle customer complaints.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                d. We will provide training and support materials as needed.
              </Text>
            </View>
            
            <Text variant="heading" weight="bold" color="BLACK" style={styles.sectionTitle}>
              5) Termination
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              Either party may terminate this agreement with written notice. Upon termination:
            </Text>
            
            <View style={styles.listContainer}>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                a. You must complete all pending orders and return any company property.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                b. We will process final payments within 30 days of termination.
              </Text>
              <Text variant="body" color="BLACK" style={styles.listItem}>
                c. You must maintain confidentiality of any proprietary information.
              </Text>
            </View>
            
            <Text variant="heading" weight="bold" color="BLACK" style={styles.sectionTitle}>
              6) Confidentiality and Data Protection
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              You agree to maintain the confidentiality of all customer information, business data, and proprietary information. You must comply with all applicable data protection laws and regulations.
            </Text>
            
            <Text variant="heading" weight="bold" color="BLACK" style={styles.sectionTitle}>
              7) Insurance and Liability
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              You are responsible for maintaining appropriate insurance coverage for your activities. We are not liable for any damages, injuries, or losses that occur during the provision of your services.
            </Text>
            
            <Text variant="heading" weight="bold" color="BLACK" style={styles.sectionTitle}>
              8) Dispute Resolution
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              Any disputes arising from this agreement will be resolved through arbitration in accordance with the laws of India. The venue for arbitration will be Bangalore, Karnataka.
            </Text>
            
            <Text variant="heading" weight="bold" color="BLACK" style={styles.sectionTitle}>
              9) Governing Law
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              This agreement is governed by the laws of India. Any legal proceedings will be subject to the jurisdiction of courts in Bangalore, Karnataka.
            </Text>
            
            <Text variant="heading" weight="bold" color="BLACK" style={styles.sectionTitle}>
              10) Amendments
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              We reserve the right to modify these terms and conditions at any time. You will be notified of any changes through the app or other official channels. Continued use of the platform after changes constitutes acceptance of the new terms.
            </Text>
            
            <Text variant="body" color="BLACK" style={styles.paragraph}>
              By accepting this agreement, you acknowledge that you have read, understood, and agree to be bound by all the terms and conditions outlined above.
            </Text>
          </View>
        );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      <View style={styles.header}>
        <Text variant="heading" weight="bold" color="BLACK">Terms and Conditions</Text>
      </View>
      
      <View style={styles.languageSelector}>
        {renderLanguageButton('english', 'English')}
        {renderLanguageButton('hindi', 'हिंदी')}
        {renderLanguageButton('telugu', 'తెలుగు')}
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {renderContent()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.WHITE 
  },
  header: { 
    paddingHorizontal: SPACING.LARGE, 
    paddingTop: SPACING.LARGE, 
    paddingBottom: SPACING.MEDIUM, 
    backgroundColor: COLORS.WHITE, 
    borderBottomWidth: 1, 
    borderBottomColor: COLORS.CARD_SHADOW 
  },
  languageSelector: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.LARGE,
    paddingVertical: SPACING.MEDIUM,
    backgroundColor: COLORS.WHITE,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.CARD_SHADOW,
  },
  languageButton: {
    flex: 1,
    paddingVertical: SPACING.SMALL,
    paddingHorizontal: SPACING.MEDIUM,
    marginHorizontal: SPACING.SMALL,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.CARD_SHADOW,
    alignItems: 'center',
  },
  selectedLanguageButton: {
    backgroundColor: COLORS.SWIGGY_ORANGE,
    borderColor: COLORS.SWIGGY_ORANGE,
  },
  scrollView: {
    flex: 1,
  },
  content: { 
    paddingHorizontal: SPACING.LARGE, 
    paddingVertical: SPACING.LARGE 
  },
  paragraph: {
    marginBottom: SPACING.MEDIUM,
    lineHeight: 22,
  },
  sectionTitle: {
    marginTop: SPACING.LARGE,
    marginBottom: SPACING.MEDIUM,
  },
  subsectionTitle: {
    fontWeight: 'bold',
    marginTop: SPACING.MEDIUM,
    marginBottom: SPACING.SMALL,
  },
  listContainer: {
    marginLeft: SPACING.MEDIUM,
    marginBottom: SPACING.MEDIUM,
  },
  listItem: {
    marginBottom: SPACING.SMALL,
    lineHeight: 20,
  },
  note: {
    fontWeight: 'bold',
    marginTop: SPACING.MEDIUM,
    marginBottom: SPACING.SMALL,
  },
});

export default LegalScreen;
