import { ADS_CONFIG } from '@/constants/ads';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ChevronLeft, ChevronRight, Globe, HelpCircle, Moon, Palette, Shield, Sparkles, User } from 'lucide-react-native';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Animated, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ToggleItem {
  key: string;
  label: string;
  description: string;
  value: boolean;
  setter: React.Dispatch<React.SetStateAction<boolean>>;
  testID: string;
}

export default function SettingsScreen() {
  const router = useRouter();

  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const [subtitlesEnabled, setSubtitlesEnabled] = useState<boolean>(false);
  const [dataSaver, setDataSaver] = useState<boolean>(false);
  const [smartDownloads, setSmartDownloads] = useState<boolean>(true);
  const [adsEnabled, setAdsEnabled] = useState<boolean>(ADS_CONFIG.enabled);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 480,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const toggleItems: ToggleItem[] = useMemo(() => (
    [
      {
        key: 'autoPlay',
        label: 'Auto-play next video',
        description: 'Keep the binge going without interruptions.',
        value: autoPlay,
        setter: setAutoPlay,
        testID: 'toggle-auto-play',
      },
      {
        key: 'subtitles',
        label: 'Always show subtitles',
        description: 'Default to captions when available.',
        value: subtitlesEnabled,
        setter: setSubtitlesEnabled,
        testID: 'toggle-subtitles',
      },
      {
        key: 'dataSaver',
        label: 'Data saver mode',
        description: 'Optimize playback quality on mobile data.',
        value: dataSaver,
        setter: setDataSaver,
        testID: 'toggle-data-saver',
      },
      {
        key: 'smartDownloads',
        label: 'Smart downloads',
        description: 'Refresh offline episodes automatically.',
        value: smartDownloads,
        setter: setSmartDownloads,
        testID: 'toggle-smart-downloads',
      },
      {
        key: 'adsEnabled',
        label: 'Show ads',
        description: 'Support the app with occasional ads.',
        value: adsEnabled,
        setter: setAdsEnabled,
        testID: 'toggle-ads-enabled',
      },
    ]
  ), [autoPlay, subtitlesEnabled, dataSaver, smartDownloads, adsEnabled]);

  const handleBack = useCallback(() => {
    console.log('Navigating back from settings');
    router.back();
  }, [router]);

  const handleClearHistory = useCallback(() => {
    console.log('Clear watch history pressed');
    Alert.alert('History cleared', 'Your watch history has been reset.');
  }, []);

  const handleManageAccount = useCallback(() => {
    console.log('Manage account pressed');
    Alert.alert('Account', 'Account management is coming soon.');
  }, []);

  const handleSupport = useCallback(() => {
    console.log('Support pressed');
    Alert.alert('Help center', 'Visit help.videostream.app for assistance.');
  }, []);

  const createToggleHandler = useCallback((key: string, setter: React.Dispatch<React.SetStateAction<boolean>>) => {
    return (value: boolean) => {
      console.log(`Toggled ${key}:`, value);
      if (key === 'adsEnabled') {
        ADS_CONFIG.enabled = value;
      }
      setter(value);
    };
  }, []);

  return (
    <View style={styles.root} testID="settings-screen-root">
      <StatusBar style="light" />
      <Stack.Screen options={{ headerShown: false }} />
      <LinearGradient
        colors={['#080c16', '#0b0f1c', '#090909']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <Pressable
            testID="settings-back-button"
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={handleBack}
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          >
            <ChevronLeft size={24} color="#fff" strokeWidth={2.5} />
          </Pressable>
          <View style={styles.headerTitles}>
            <Text style={styles.title}>Settings</Text>
            <Text style={styles.subtitle}>Fine-tune your streaming experience</Text>
          </View>
          <View style={styles.headerPlaceholder} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View style={[styles.sectionCard, styles.brandCard, { opacity: fadeAnim }]}
            testID="settings-brand-card"
          >
            <LinearGradient
              colors={['rgba(77, 139, 255, 0.25)', 'rgba(250, 128, 114, 0.15)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.brandGradientBg}
            >
              <View style={styles.brandIconWrapper}>
                <Sparkles size={28} color="#ffd700" strokeWidth={2.4} />
              </View>
              <View style={styles.brandCopy}>
                <Text style={styles.brandTitle}>VideoStream Premium</Text>
                <Text style={styles.brandDescription}>Take control of how you discover and download your favorite stories.</Text>
              </View>
            </LinearGradient>
          </Animated.View>

          <Animated.View style={[styles.sectionCard, styles.preferenceCard, { opacity: fadeAnim }]}
            testID="settings-preferences-card"
          >
            <Text style={styles.sectionLabel}>Playback Preferences</Text>
            {toggleItems.map((item) => (
              <View key={item.key} style={styles.toggleRow} testID={`toggle-row-${item.key}`}>
                <View style={styles.toggleTextGroup}>
                  <Text style={styles.toggleLabel}>{item.label}</Text>
                  <Text style={styles.toggleDescription}>{item.description}</Text>
                </View>
                <Switch
                  testID={item.testID}
                  trackColor={{ false: 'rgba(255, 255, 255, 0.2)', true: '#4d8bff' }}
                  thumbColor={item.value ? '#fff' : '#e0e0e0'}
                  ios_backgroundColor="rgba(255, 255, 255, 0.2)"
                  onValueChange={createToggleHandler(item.key, item.setter)}
                  value={item.value}
                />
              </View>
            ))}
          </Animated.View>

          <Animated.View style={[styles.sectionCard, { opacity: fadeAnim }]} testID="settings-theme-card">
            <Text style={styles.sectionLabel}>Personalization</Text>
            <Pressable
              testID="open-theme-picker"
              style={({ pressed }) => [styles.actionRow, pressed && styles.actionRowPressed]}
              onPress={() => {
                console.log('Theme picker pressed');
                Alert.alert('Themes', 'Custom themes are coming soon.');
              }}
            >
              <View style={styles.actionIconWrapper}>
                <Palette size={20} color="#fff" strokeWidth={2.5} />
              </View>
              <View style={styles.actionCopy}>
                <Text style={styles.actionTitle}>Appearance</Text>
                <Text style={styles.actionSubtitle}>Switch between light, dark, and ambient</Text>
              </View>
              <ChevronRight size={20} color="rgba(255, 255, 255, 0.6)" strokeWidth={2.5} />
            </Pressable>
            <Pressable
              testID="open-language-settings"
              style={({ pressed }) => [styles.actionRow, pressed && styles.actionRowPressed]}
              onPress={() => {
                console.log('Language settings pressed');
                Alert.alert('Language', 'Language settings are coming soon.');
              }}
            >
              <View style={styles.actionIconWrapper}>
                <Globe size={20} color="#fff" strokeWidth={2.5} />
              </View>
              <View style={styles.actionCopy}>
                <Text style={styles.actionTitle}>Language</Text>
                <Text style={styles.actionSubtitle}>English (United States)</Text>
              </View>
              <ChevronRight size={20} color="rgba(255, 255, 255, 0.6)" strokeWidth={2.5} />
            </Pressable>
          </Animated.View>

          <Animated.View style={[styles.sectionCard, { opacity: fadeAnim }]} testID="settings-account-card">
            <Text style={styles.sectionLabel}>Account & Security</Text>
            <Pressable
              testID="manage-account-button"
              style={({ pressed }) => [styles.actionRow, pressed && styles.actionRowPressed]}
              onPress={handleManageAccount}
            >
              <View style={styles.actionIconWrapper}>
                <User size={20} color="#fff" strokeWidth={2.5} />
              </View>
              <View style={styles.actionCopy}>
                <Text style={styles.actionTitle}>Manage account</Text>
                <Text style={styles.actionSubtitle}>Subscriptions, profiles, and billing</Text>
              </View>
              <ChevronRight size={20} color="rgba(255, 255, 255, 0.6)" strokeWidth={2.5} />
            </Pressable>
            <Pressable
              testID="privacy-settings-button"
              style={({ pressed }) => [styles.actionRow, pressed && styles.actionRowPressed]}
              onPress={() => {
                console.log('Privacy settings pressed');
                Alert.alert('Privacy', 'Privacy controls are coming soon.');
              }}
            >
              <View style={styles.actionIconWrapper}>
                <Shield size={20} color="#fff" strokeWidth={2.5} />
              </View>
              <View style={styles.actionCopy}>
                <Text style={styles.actionTitle}>Privacy controls</Text>
                <Text style={styles.actionSubtitle}>Playback history and personalized ads</Text>
              </View>
              <ChevronRight size={20} color="rgba(255, 255, 255, 0.6)" strokeWidth={2.5} />
            </Pressable>
          </Animated.View>

          <Animated.View style={[styles.sectionCard, styles.supportCard, { opacity: fadeAnim }]} testID="settings-support-card">
            <Text style={styles.sectionLabel}>Support</Text>
            <Pressable
              testID="clear-history-button"
              style={({ pressed }) => [styles.actionRow, styles.dangerActionRow, pressed && styles.actionRowPressed]}
              onPress={handleClearHistory}
            >
              <View style={styles.dangerIconWrapper}>
                <Moon size={20} color="#ff6b6b" strokeWidth={2.5} />
              </View>
              <View style={styles.actionCopy}>
                <Text style={styles.actionTitleDanger}>Clear watch history</Text>
                <Text style={styles.actionSubtitle}>Reset personalized recommendations</Text>
              </View>
              <ChevronRight size={20} color="rgba(255, 107, 107, 0.7)" strokeWidth={2.5} />
            </Pressable>
            <Pressable
              testID="support-button"
              style={({ pressed }) => [styles.actionRow, pressed && styles.actionRowPressed]}
              onPress={handleSupport}
            >
              <View style={styles.actionIconWrapper}>
                <HelpCircle size={20} color="#fff" strokeWidth={2.5} />
              </View>
              <View style={styles.actionCopy}>
                <Text style={styles.actionTitle}>Help & feedback</Text>
                <Text style={styles.actionSubtitle}>Talk to us or browse FAQs</Text>
              </View>
              <ChevronRight size={20} color="rgba(255, 255, 255, 0.6)" strokeWidth={2.5} />

            </Pressable>
            <Pressable>
              <View style={styles.developerSection}>
                <Text style={styles.developerLabel}>Developer</Text>
                <Text style={styles.developerName}>Jubayer Fahim</Text>
              </View>
            </Pressable>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#040507',
  },
  developer: {
    color: 'white',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
    gap: 16,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  backButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.95 }],
  },
  headerTitles: {
    flex: 1,
  },
  headerPlaceholder: {
    width: 42,
  },
  title: {
    fontSize: 28,
    color: '#fff',
    fontWeight: '700' as const,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500' as const,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 20,
  },
  sectionCard: {
    backgroundColor: 'rgba(14, 16, 22, 0.88)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    padding: 20,
  },
  brandCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  brandIconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(77, 139, 255, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(77, 139, 255, 0.35)',
  },
  brandCopy: {
    flex: 1,
    gap: 6,
  },
  brandTitle: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '700' as const,
  },
  brandDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.72)',
    lineHeight: 20,
  },
  preferenceCard: {
    gap: 18,
  },
  sectionLabel: {
    fontSize: 12,
    letterSpacing: 1,
    color: 'rgba(255, 255, 255, 0.55)',
    fontWeight: '700' as const,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  toggleTextGroup: {
    flex: 1,
    gap: 4,
  },
  toggleLabel: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600' as const,
  },
  toggleDescription: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.6)',
    lineHeight: 18,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    gap: 16,
  },
  actionRowPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  actionIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  actionCopy: {
    flex: 1,
    gap: 4,
  },
  actionTitle: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600' as const,
  },
  actionTitleDanger: {
    fontSize: 16,
    color: '#ff6b6b',
    fontWeight: '700' as const,
  },
  actionSubtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  supportCard: {
    paddingVertical: 8,
  },
  dangerActionRow: {
    borderTopWidth: 0,
    backgroundColor: 'rgba(255, 107, 107, 0.08)',
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  dangerIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 107, 107, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.3)',
  },
  brandGradientBg: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderWidth: 1,
    borderColor: 'rgba(77, 139, 255, 0.2)',
  },
  developerSection: {
    marginTop: 16,
    alignItems: 'center',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  developerLabel: {
    fontSize: 12,
    letterSpacing: 1,
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: '600' as const,
    textTransform: 'uppercase',
  },
  developerName: {
    fontSize: 16,
    color: 'rgba(77, 139, 255, 0.9)',
    fontWeight: '700' as const,
    marginTop: 6,
  },
});
