import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useThemeContext } from '@/context/ThemeContext';
import { Colors } from '@/constants/theme';

export default function HomeScreen() {
  const router = useRouter();
  const { isDarkMode } = useThemeContext();
  const colors = isDarkMode ? Colors.dark : Colors.light;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <View style={[styles.logo, { backgroundColor: isDarkMode ? '#1e3a5f' : '#E6F4FE' }]}>
            <Text style={styles.logoText}>🛡️</Text>
          </View>
          <Text style={[styles.appName, { color: colors.text }]}>URL Guard Pro</Text>
          <Text style={[styles.appSubtitle, { color: isDarkMode ? '#aaa' : '#666' }]}>Advanced URL Security</Text>
        </View>

        <View style={styles.headingContainer}>
          <Text style={[styles.heading, { color: colors.text }]}>Protect Your Browsing</Text>
          <Text style={[styles.subheading, { color: isDarkMode ? '#aaa' : '#666' }]}>Advanced security for every link</Text>
        </View>

        <View style={styles.fieldsContainer}>
          <View style={[styles.field, { borderColor: colors.border, backgroundColor: colors.card }]}>
            <Text style={[styles.fieldTitle, { color: colors.text }]}>Real Time Scanning</Text>
            <Text style={[styles.fieldDescription, { color: isDarkMode ? '#aaa' : '#666' }]}>Instant URL analysis with powerful security engines</Text>
          </View>

          <View style={[styles.field, { borderColor: colors.border, backgroundColor: colors.card }]}>
            <Text style={[styles.fieldTitle, { color: colors.text }]}>Privacy First</Text>
            <Text style={[styles.fieldDescription, { color: isDarkMode ? '#aaa' : '#666' }]}>Your security and privacy are our top priority</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.scanButton}
          onPress={() => router.push('/(tabs)/scanner')}
        >
          <Text style={styles.scanButtonText}>Start Security Scan</Text>
          <Text style={styles.scanButtonSubtext}>Scan any URL instantly</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.settingsButton, { borderColor: colors.border, backgroundColor: colors.card }]}
          onPress={() => router.push('/(tabs)/settings')}
        >
          <Text style={[styles.settingsButtonText, { color: colors.text }]}>Settings</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={[styles.poweredBy, { color: isDarkMode ? '#666' : '#999' }]}>Powered by URL Guardian</Text>
          <Text style={[styles.footerText, { color: isDarkMode ? '#555' : '#bbb' }]}>Professional URL Security</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  logoText: {
    fontSize: 40,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  appSubtitle: {
    fontSize: 16,
    marginTop: 4,
    textAlign: 'center',
  },
  headingContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subheading: {
    fontSize: 14,
    textAlign: 'center',
  },
  fieldsContainer: {
    width: '100%',
    gap: 16,
    marginBottom: 30,
  },
  field: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  fieldTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
    textAlign: 'center',
  },
  fieldDescription: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  scanButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  scanButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  scanButtonSubtext: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
  },
  settingsButton: {
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 32,
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
  },
  settingsButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
    paddingBottom: 20,
  },
  poweredBy: {
    fontSize: 12,
    marginBottom: 4,
    textAlign: 'center',
  },
  footerText: {
    fontSize: 11,
    textAlign: 'center',
  },
});
