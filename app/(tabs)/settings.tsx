import { IconSymbol } from '@/components/ui/icon-symbol';
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from '@/constants/videoTheme';
import {
    Language,
    Location,
    SubtitlePreference,
    ThemeMode,
    VideoQuality,
    useSettings,
} from '@/contexts/SettingsContext';
import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const LANGUAGES: { label: string; value: Language }[] = [
  { label: '🇺🇸 English', value: 'en' },
  { label: '🇪🇸 Español', value: 'es' },
  { label: '🇫🇷 Français', value: 'fr' },
  { label: '🇩🇪 Deutsch', value: 'de' },
  { label: '🇯🇵 日本語', value: 'ja' },
];

const LOCATIONS: { label: string; value: Location }[] = [
  { label: '🇺🇸 United States', value: 'US' },
  { label: '🇬🇧 United Kingdom', value: 'UK' },
  { label: '🇪🇺 Europe', value: 'EU' },
  { label: '🇨🇦 Canada', value: 'CA' },
  { label: '🇦🇺 Australia', value: 'AU' },
  { label: '🇮🇳 India', value: 'IN' },
];

const THEMES: { label: string; value: ThemeMode }[] = [
  { label: '☀️ Light', value: 'light' },
  { label: '🌙 Dark', value: 'dark' },
  { label: '⚙️ Auto', value: 'auto' },
];

const VIDEO_QUALITIES: { label: string; value: VideoQuality }[] = [
  { label: '⚡ Auto', value: 'auto' },
  { label: '📺 SD (480p)', value: 'sd' },
  { label: '📺 HD (1080p)', value: 'hd' },
  { label: '🎬 4K', value: '4k' },
];

const SUBTITLE_OPTIONS: { label: string; value: SubtitlePreference }[] = [
  { label: '❌ Off', value: 'off' },
  { label: '⚙️ Auto Detect', value: 'auto' },
  { label: '✓ Always On', value: 'always' },
];

const KEYBOARD_SHORTCUTS = [
  { key: 'SPACE', action: 'Play/Pause' },
  { key: 'F', action: 'Fullscreen' },
  { key: '→ / ←', action: 'Seek +10s / -10s' },
  { key: 'M', action: 'Mute/Unmute' },
  { key: '+ / -', action: 'Volume Up/Down' },
];

export default function SettingsScreen() {
  const {
    theme,
    setTheme,
    language,
    setLanguage,
    location,
    setLocation,
    videoQuality,
    setVideoQuality,
    subtitles,
    setSubtitles,
    notificationsEnabled,
    setNotificationsEnabled,
    pushNotificationsEnabled,
    setPushNotificationsEnabled,
    userEmail,
    setUserEmail,
    userName,
    setUserName,
  } = useSettings();

  const [editingProfile, setEditingProfile] = useState(false);
  const [tempName, setTempName] = useState(userName || '');
  const [tempEmail, setTempEmail] = useState(userEmail || '');
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);

  const handleSaveProfile = async () => {
    await setUserName(tempName);
    await setUserEmail(tempEmail);
    setEditingProfile(false);
  };

  const ToggleSwitch = ({ value, onValueChange }: { value: boolean; onValueChange: (v: boolean) => void }) => (
    <TouchableOpacity
      onPress={() => onValueChange(!value)}
      style={[styles.toggleSwitch, value && styles.toggleSwitchOn]}
    >
      <View style={[styles.toggleDot, value && styles.toggleDotOn]} />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <IconSymbol name="gearshape.fill" size={32} color={COLORS.primary} />
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Settings</Text>
            <Text style={styles.headerSubtitle}>Customize your VideoFlix experience</Text>
          </View>
        </View>
      </View>

      {/* Account/Profile Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👤 Account & Profile</Text>
        {!editingProfile ? (
          <>
            <View style={styles.profileCard}>
              <View style={styles.profileAvatar}>
                <Text style={styles.avatarText}>{(userName?.charAt(0) || 'U').toUpperCase()}</Text>
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>{userName || 'User'}</Text>
                <Text style={styles.profileEmail}>{userEmail || 'No email set'}</Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => {
                setTempName(userName || '');
                setTempEmail(userEmail || '');
                setEditingProfile(true);
              }}
              style={styles.button}
            >
              <Text style={styles.buttonText}>✏️ Edit Profile</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor={COLORS.textSecondary}
              value={tempName}
              onChangeText={setTempName}
            />
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              placeholderTextColor={COLORS.textSecondary}
              value={tempEmail}
              onChangeText={setTempEmail}
              keyboardType="email-address"
            />
            <View style={styles.buttonRow}>
              <TouchableOpacity
                onPress={() => setEditingProfile(false)}
                style={[styles.button, styles.buttonSecondary]}
              >
                <Text style={styles.buttonTextSecondary}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleSaveProfile} style={styles.button}>
                <Text style={styles.buttonText}>✓ Save</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>

      {/* Theme Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🌡️ Appearance</Text>
        <Text style={styles.sectionDescription}>Choose your preferred theme</Text>
        <View style={styles.optionsContainer}>
          {THEMES.map(t => (
            <TouchableOpacity
              key={t.value}
              onPress={() => setTheme(t.value)}
              style={[styles.optionCard, theme === t.value && styles.optionCardSelected]}
              activeOpacity={0.8}
            >
              <Text style={[styles.optionLabel, theme === t.value && styles.optionLabelSelected]}>
                {t.label}
              </Text>
              {theme === t.value && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Video Quality Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎬 Video Quality</Text>
        <Text style={styles.sectionDescription}>Default playback quality</Text>
        <View style={styles.listContainer}>
          {VIDEO_QUALITIES.map(quality => (
            <TouchableOpacity
              key={quality.value}
              onPress={() => setVideoQuality(quality.value)}
              style={[styles.listItem, videoQuality === quality.value && styles.listItemSelected]}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.listItemText,
                  videoQuality === quality.value && styles.listItemTextSelected,
                ]}
              >
                {quality.label}
              </Text>
              {videoQuality === quality.value && <Text style={styles.radioButton}>●</Text>}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Subtitle Preferences Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📝 Subtitles</Text>
        <Text style={styles.sectionDescription}>Subtitle display settings</Text>
        <View style={styles.listContainer}>
          {SUBTITLE_OPTIONS.map(option => (
            <TouchableOpacity
              key={option.value}
              onPress={() => setSubtitles(option.value)}
              style={[styles.listItem, subtitles === option.value && styles.listItemSelected]}
              activeOpacity={0.7}
            >
              <Text
                style={[styles.listItemText, subtitles === option.value && styles.listItemTextSelected]}
              >
                {option.label}
              </Text>
              {subtitles === option.value && <Text style={styles.radioButton}>●</Text>}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Language Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🌐 Language</Text>
        <Text style={styles.sectionDescription}>Select your preferred language</Text>
        <View style={styles.listContainer}>
          {LANGUAGES.map(lang => (
            <TouchableOpacity
              key={lang.value}
              onPress={() => setLanguage(lang.value)}
              style={[styles.listItem, language === lang.value && styles.listItemSelected]}
              activeOpacity={0.7}
            >
              <Text style={[styles.listItemText, language === lang.value && styles.listItemTextSelected]}>
                {lang.label}
              </Text>
              {language === lang.value && <Text style={styles.radioButton}>●</Text>}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Location Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📍 Location</Text>
        <Text style={styles.sectionDescription}>Set your content region</Text>
        <View style={styles.listContainer}>
          {LOCATIONS.map(loc => (
            <TouchableOpacity
              key={loc.value}
              onPress={() => setLocation(loc.value)}
              style={[styles.listItem, location === loc.value && styles.listItemSelected]}
              activeOpacity={0.7}
            >
              <Text style={[styles.listItemText, location === loc.value && styles.listItemTextSelected]}>
                {loc.label}
              </Text>
              {location === loc.value && <Text style={styles.radioButton}>●</Text>}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Notifications Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔔 Notifications</Text>
        <Text style={styles.sectionDescription}>Manage notification settings</Text>

        <View style={styles.toggleItem}>
          <View>
            <Text style={styles.toggleLabel}>📬 In-App Alerts</Text>
            <Text style={styles.toggleDescription}>Receive alerts for new content</Text>
          </View>
          <ToggleSwitch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
          />
        </View>

        <View style={styles.toggleItem}>
          <View>
            <Text style={styles.toggleLabel}>📱 Push Notifications</Text>
            <Text style={styles.toggleDescription}>Enable system notifications</Text>
          </View>
          <ToggleSwitch
            value={pushNotificationsEnabled}
            onValueChange={setPushNotificationsEnabled}
          />
        </View>
      </View>

      {/* Keyboard Shortcuts Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⌨️ Keyboard Shortcuts</Text>
        <TouchableOpacity
          onPress={() => setShowKeyboardShortcuts(true)}
          style={styles.button}
        >
          <Text style={styles.buttonText}>View Shortcuts</Text>
        </TouchableOpacity>
      </View>

      {/* App Info Section */}
      <View style={[styles.section, styles.lastSection]}>
        <Text style={styles.sectionTitle}>ℹ️ About</Text>
        <View style={styles.infoBox}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>App Version</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Current Theme</Text>
            <Text style={styles.infoValue}>{theme.charAt(0).toUpperCase() + theme.slice(1)}</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Video Quality</Text>
            <Text style={styles.infoValue}>{videoQuality.toUpperCase()}</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Language</Text>
            <Text style={styles.infoValue}>{language.toUpperCase()}</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Region</Text>
            <Text style={styles.infoValue}>{location}</Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>VideoFlix © 2025</Text>
        <Text style={styles.footerSubtext}>Premium Video Streaming Experience</Text>
      </View>

      {/* Keyboard Shortcuts Modal */}
      <Modal
        visible={showKeyboardShortcuts}
        transparent
        animationType="slide"
        onRequestClose={() => setShowKeyboardShortcuts(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>⌨️ Keyboard Shortcuts</Text>
              <TouchableOpacity
                onPress={() => setShowKeyboardShortcuts(false)}
                style={styles.closeButton}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.shortcutsList}>
              {KEYBOARD_SHORTCUTS.map((shortcut, index) => (
                <View key={index} style={styles.shortcutItem}>
                  <View style={styles.shortcutKey}>
                    <Text style={styles.shortcutKeyText}>{shortcut.key}</Text>
                  </View>
                  <Text style={styles.shortcutAction}>{shortcut.action}</Text>
                </View>
              ))}
            </ScrollView>

            <TouchableOpacity
              onPress={() => setShowKeyboardShortcuts(false)}
              style={styles.button}
            >
              <Text style={styles.buttonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  headerSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '400',
  },
  section: {
    marginHorizontal: SPACING.lg,
    marginVertical: SPACING.lg,
  },
  lastSection: {
    marginBottom: SPACING.xxl,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  sectionDescription: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '400',
    marginBottom: SPACING.md,
  },
  profileCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
    ...SHADOWS.small,
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  avatarText: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '700',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  profileEmail: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '400',
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    color: COLORS.text,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  buttonSecondary: {
    backgroundColor: COLORS.surface,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  buttonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
  },
  buttonTextSecondary: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '700',
  },
  optionsContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
    flexWrap: 'wrap',
  },
  optionCard: {
    flex: 1,
    minWidth: '30%',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 2,
    borderColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  optionCardSelected: {
    backgroundColor: COLORS.surfaceLight,
    borderColor: COLORS.primary,
  },
  optionLabel: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  optionLabelSelected: {
    color: COLORS.primary,
  },
  checkmark: {
    marginTop: SPACING.sm,
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '700',
  },
  listContainer: {
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
  },
  listItem: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  listItemSelected: {
    backgroundColor: COLORS.surfaceLight,
  },
  listItemText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '500',
    flex: 1,
  },
  listItemTextSelected: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  radioButton: {
    color: COLORS.primary,
    fontSize: 18,
    marginLeft: SPACING.md,
  },
  toggleItem: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  toggleLabel: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  toggleDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '400',
  },
  toggleSwitch: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleSwitchOn: {
    backgroundColor: COLORS.primary,
  },
  toggleDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.text,
    alignSelf: 'flex-start',
  },
  toggleDotOn: {
    alignSelf: 'flex-end',
  },
  infoBox: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    ...SHADOWS.small,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
  },
  infoLabel: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  infoValue: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
  },
  infoDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: SPACING.lg,
  },
  footerText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  footerSubtext: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '400',
    marginTop: SPACING.xs,
    opacity: 0.7,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '700',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
  },
  shortcutsList: {
    marginBottom: SPACING.lg,
  },
  shortcutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  shortcutKey: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    marginRight: SPACING.lg,
    minWidth: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shortcutKeyText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '700',
  },
  shortcutAction: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
  },
});
