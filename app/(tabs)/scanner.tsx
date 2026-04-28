import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { useThemeContext } from '@/context/ThemeContext';
import { Colors } from '@/constants/theme';

const API_URL = 'https://schoolprojo-testproduction-1.onrender.com';

export default function ScannerScreen() {
  const { isDarkMode } = useThemeContext();
  const colors = isDarkMode ? Colors.dark : Colors.light;
  const [url, setUrl] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [loading, setLoading] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [history, setHistory] = useState([
    { id: '1', url: 'https://example.com', status: 'Safe', date: '2026-04-28' },
    { id: '2', url: 'https://google.com', status: 'Safe', date: '2026-04-27' },
    { id: '3', url: 'https://phishing-site.net', status: 'Warning', date: '2026-04-26' },
  ]);

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to clear all scan history?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: () => setHistory([]) },
      ]
    );
  };

  const handleScan = async () => {
    if (!url.trim()) {
      Alert.alert('Error', 'Please enter a URL to scan');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/scan`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(url.trim()),
      });

      if (!response.ok) {
        throw new Error('Scan failed');
      }

      const result = await response.json();
      setScanResult(result);

      const status = result.classification === 'benign' ? 'Safe' : result.classification === 'phishing' ? 'Dangerous' : 'Warning';
      const newScan = {
        id: Date.now().toString(),
        url: url.trim(),
        status: status,
        date: new Date().toISOString().split('T')[0],
      };
      setHistory([newScan, ...history]);
      setUrl('');
    } catch (error) {
      Alert.alert('Scan Error', 'Failed to scan URL. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <Text style={[styles.title, { color: colors.text }]}>Advanced URL Scanner</Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.fieldButton, { borderColor: colors.border, backgroundColor: colors.card }]}
          onPress={() => setShowHistory(!showHistory)}
        >
          <Text style={[styles.fieldButtonText, { color: colors.text }]}>History</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.fieldButton, { borderColor: colors.border, backgroundColor: colors.card }]}
          onPress={handleClearHistory}
        >
          <Text style={[styles.fieldButtonText, { color: colors.text }]}>Clear</Text>
        </TouchableOpacity>
      </View>

      {showHistory && (
        <View style={[styles.historyContainer, { borderColor: colors.border, backgroundColor: colors.card }]}>
          {history.length === 0 ? (
            <Text style={[styles.emptyText, { color: isDarkMode ? '#666' : '#999' }]}>No scan history</Text>
          ) : (
            history.map((item) => (
              <View key={item.id} style={[styles.historyItem, { borderBottomColor: colors.border }]}>
                <View style={styles.historyInfo}>
                  <Text style={[styles.historyUrl, { color: colors.text }]}>{item.url}</Text>
                  <Text style={[styles.historyDate, { color: isDarkMode ? '#666' : '#999' }]}>{item.date}</Text>
                </View>
                <View style={[styles.statusBadge, item.status === 'Warning' ? styles.statusWarning : styles.statusSafe]}>
                  <Text style={styles.statusText}>{item.status}</Text>
                </View>
              </View>
            ))
          )}
        </View>
      )}

      <View style={styles.inputSection}>
        <Text style={[styles.inputLabel, { color: colors.text }]}>Enter URL to Scan</Text>
        <TextInput
          style={[styles.input, { borderColor: colors.border, color: colors.text, backgroundColor: colors.card }]}
          placeholder="example.com"
          placeholderTextColor={isDarkMode ? '#666' : '#999'}
          value={url}
          onChangeText={setUrl}
          autoCapitalize="none"
          keyboardType="url"
        />
      </View>

      <TouchableOpacity style={styles.scanButton} onPress={handleScan} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.scanButtonText}>Start Security Scan</Text>
        )}
      </TouchableOpacity>

      {scanResult && (
        <View style={[styles.resultContainer, { borderColor: colors.border, backgroundColor: colors.card }]}>
          <Text style={[styles.resultTitle, { color: colors.text }]}>Scan Result</Text>
          <View style={[styles.resultBadge, scanResult.classification === 'benign' ? styles.safeBadge : scanResult.classification === 'phishing' ? styles.dangerBadge : styles.warningBadge]}>
            <Text style={styles.resultBadgeText}>{scanResult.classification.toUpperCase()}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={[styles.resultLabel, { color: isDarkMode ? '#aaa' : '#666' }]}>Confidence:</Text>
            <Text style={[styles.resultValue, { color: colors.text }]}>{scanResult.confidence}%</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={[styles.resultLabel, { color: isDarkMode ? '#aaa' : '#666' }]}>Risk Score:</Text>
            <Text style={[styles.resultValue, { color: colors.text }]}>{scanResult.risk_score}%</Text>
          </View>

          {scanResult.features && scanResult.features.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Features</Text>
              {scanResult.features.map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Text style={[styles.featureName, { color: colors.text }]}>{feature.feature_name}</Text>
                  <Text style={[styles.featureValue, { color: isDarkMode ? '#aaa' : '#666' }]}>{feature.feature_value}</Text>
                </View>
              ))}
            </View>
          )}

          {scanResult.risk_factors && scanResult.risk_factors.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Risk Factors</Text>
              {scanResult.risk_factors.map((factor, index) => (
                <View key={index} style={styles.riskFactorItem}>
                  <Text style={[styles.riskFactorName, { color: colors.text }]}>{factor.factor_name}</Text>
                  <Text style={[styles.riskFactorSeverity, factor.severity === 'high' ? styles.highSeverity : factor.severity === 'medium' ? styles.mediumSeverity : styles.lowSeverity]}>{factor.severity.toUpperCase()}</Text>
                  <Text style={[styles.riskFactorDesc, { color: isDarkMode ? '#aaa' : '#666' }]}>{factor.description}</Text>
                </View>
              ))}
            </View>
          )}

          {scanResult.recommendations && scanResult.recommendations.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Recommendations</Text>
              {scanResult.recommendations.map((rec, index) => (
                <View key={index} style={styles.recommendationItem}>
                  <Text style={[styles.recTitle, { color: colors.text }]}>{rec.title}</Text>
                  <Text style={[styles.recDesc, { color: isDarkMode ? '#aaa' : '#666' }]}>{rec.description}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      )}

      <View style={[styles.tipsContainer, { borderColor: colors.border, backgroundColor: colors.card }]}>
        <Text style={[styles.tipsTitle, { color: colors.text }]}>Security Tips</Text>
        <View style={styles.tipItem}>
          <Text style={[styles.tipBullet, { color: '#007AFF' }]}>•</Text>
          <Text style={[styles.tipText, { color: isDarkMode ? '#aaa' : '#333' }]}>Always verify URLs before clicking</Text>
        </View>
        <View style={styles.tipItem}>
          <Text style={[styles.tipBullet, { color: '#007AFF' }]}>•</Text>
          <Text style={[styles.tipText, { color: isDarkMode ? '#aaa' : '#333' }]}>Look for HTTPS in secure websites</Text>
        </View>
        <View style={styles.tipItem}>
          <Text style={[styles.tipBullet, { color: '#007AFF' }]}>•</Text>
          <Text style={[styles.tipText, { color: isDarkMode ? '#aaa' : '#333' }]}>Be cautious of shortened URLs</Text>
        </View>
      </View>

      <View style={[styles.noteContainer, { borderColor: colors.border, backgroundColor: colors.card }]}>
        <Text style={[styles.noteTitle, { color: colors.text }]}>Important Note</Text>
        <Text style={[styles.noteText, { color: isDarkMode ? '#aaa' : '#666' }]}>
          This model only scans for valid URLs. It might flag unavailable URLs as safe since they cannot be properly analysed.
        </Text>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
    width: '100%',
    justifyContent: 'center',
  },
  fieldButton: {
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    flex: 1,
  },
  fieldButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  historyContainer: {
    marginBottom: 24,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    width: '100%',
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 14,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    gap: 12,
  },
  historyInfo: {
    alignItems: 'center',
  },
  historyUrl: {
    fontSize: 14,
    marginBottom: 4,
    textAlign: 'center',
  },
  historyDate: {
    fontSize: 12,
    textAlign: 'center',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusSafe: {
    backgroundColor: '#E6F9F0',
  },
  statusWarning: {
    backgroundColor: '#FFF3E6',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  inputSection: {
    marginBottom: 16,
    width: '100%',
    alignItems: 'center',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    width: '100%',
    textAlign: 'center',
  },
  scanButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 24,
    width: '100%',
  },
  scanButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  tipsContainer: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    width: '100%',
    alignItems: 'center',
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    justifyContent: 'center',
  },
  tipBullet: {
    fontSize: 16,
    marginRight: 8,
    lineHeight: 20,
  },
  tipText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  noteContainer: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    width: '100%',
    alignItems: 'center',
  },
  noteTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  noteText: {
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
  },
  resultContainer: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    width: '100%',
    alignItems: 'center',
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  resultBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 12,
  },
  resultBadgeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 8,
  },
  resultLabel: {
    fontSize: 14,
  },
  resultValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  safeBadge: {
    backgroundColor: '#10B981',
  },
  warningBadge: {
    backgroundColor: '#F59E0B',
  },
  dangerBadge: {
    backgroundColor: '#EF4444',
  },
  section: {
    marginTop: 12,
    width: '100%',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  featureItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  featureName: {
    fontSize: 13,
  },
  featureValue: {
    fontSize: 13,
  },
  riskFactorItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    alignItems: 'center',
  },
  riskFactorName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  riskFactorSeverity: {
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginBottom: 4,
  },
  highSeverity: {
    backgroundColor: '#FEE2E2',
    color: '#DC2626',
  },
  mediumSeverity: {
    backgroundColor: '#FEF3C7',
    color: '#D97706',
  },
  lowSeverity: {
    backgroundColor: '#DBEAFE',
    color: '#2563EB',
  },
  riskFactorDesc: {
    fontSize: 12,
    textAlign: 'center',
  },
  recommendationItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    alignItems: 'center',
  },
  recTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  recDesc: {
    fontSize: 12,
    textAlign: 'center',
  },
});
