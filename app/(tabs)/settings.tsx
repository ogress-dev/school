import { StyleSheet, View, Text, ScrollView, Switch, TouchableOpacity, Alert, Linking } from 'react-native';
import { useThemeContext } from '@/context/ThemeContext';
import { Colors } from '@/constants/theme';

export default function SettingsScreen() {
  const { isDarkMode, toggleDarkMode } = useThemeContext();
  const colors = isDarkMode ? Colors.dark : Colors.light;

  const handleCheckUpdates = () => {
    Alert.alert('Check for Updates', 'Up to Date');
  };

  const handleHelpSupport = () => {
    Linking.openURL('mailto:ogresmurathimi@gmail.com');
  };

  const handlePrivacyPolicy = () => {
    Alert.alert('Privacy Policy', 'We do not store or share your scanned URLs');
  };

  const handleTermsOfService = () => {
    Alert.alert('Terms of Service', 'Use responsibly for security purposes only');
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={[styles.content, { backgroundColor: colors.background }]}>
      {/* Dark Mode Preference */}
      <View style={[styles.section, { width: '100%' }]}>
        <Text style={[styles.sectionTitle, { color: isDarkMode ? '#aaa' : '#666', textAlign: 'center' }]}>Dark Mode Preference</Text>
        <View style={[styles.row, { borderBottomColor: colors.border }]}>
          <Text style={[styles.rowLabel, { color: colors.text }]}>Dark Mode</Text>
          <Switch
            value={isDarkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ false: '#e0e0e0', true: '#007AFF' }}
            thumbColor={isDarkMode ? '#fff' : '#f4f3f4'}
          />
        </View>
      </View>

      {/* Legal */}
      <View style={[styles.section, { width: '100%' }]}>
        <Text style={[styles.sectionTitle, { color: isDarkMode ? '#aaa' : '#666', textAlign: 'center' }]}>Legal</Text>
        <TouchableOpacity style={[styles.row, { borderBottomColor: colors.border }]} onPress={handlePrivacyPolicy}>
          <Text style={[styles.rowLabel, { color: colors.text }]}>Privacy Policy</Text>
          <Text style={[styles.rowValue, { color: isDarkMode ? '#666' : '#666' }]}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.row, { borderBottomColor: colors.border }]} onPress={handleTermsOfService}>
          <Text style={[styles.rowLabel, { color: colors.text }]}>Terms of Service</Text>
          <Text style={[styles.rowValue, { color: isDarkMode ? '#666' : '#666' }]}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Support */}
      <View style={[styles.section, { width: '100%' }]}>
        <Text style={[styles.sectionTitle, { color: isDarkMode ? '#aaa' : '#666', textAlign: 'center' }]}>Support</Text>
        <TouchableOpacity style={[styles.row, { borderBottomColor: colors.border }]} onPress={handleCheckUpdates}>
          <Text style={[styles.rowLabel, { color: colors.text }]}>Check for Updates</Text>
          <Text style={[styles.rowValue, { color: isDarkMode ? '#aaa' : '#666' }]}>Up to Date</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.row, { borderBottomColor: colors.border }]} onPress={handleHelpSupport}>
          <Text style={[styles.rowLabel, { color: colors.text }]}>Help & Support</Text>
          <Text style={[styles.rowValue, { color: isDarkMode ? '#aaa' : '#666' }]}>ogresmurathimi@gmail.com</Text>
        </TouchableOpacity>
        <View style={[styles.row, { borderBottomColor: colors.border }]}>
          <Text style={[styles.rowLabel, { color: colors.text }]}>Model Version</Text>
          <Text style={[styles.rowValue, { color: isDarkMode ? '#aaa' : '#666' }]}>URL Guard Pro v3.2.1</Text>
        </View>
      </View>

      {/* About */}
      <View style={[styles.section, { width: '100%' }]}>
        <Text style={[styles.sectionTitle, { color: isDarkMode ? '#aaa' : '#666', textAlign: 'center' }]}>About</Text>
        <View style={[styles.row, { borderBottomColor: colors.border }]}>
          <Text style={[styles.rowLabel, { color: colors.text }]}>App Version</Text>
          <Text style={[styles.rowValue, { color: isDarkMode ? '#aaa' : '#666' }]}>1.0.0</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingBottom: 40,
    alignItems: 'center',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    gap: 4,
  },
  rowLabel: {
    fontSize: 16,
  },
  rowValue: {
    fontSize: 14,
  },
});
