import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark' | 'auto';
export type Language = 'en' | 'es' | 'fr' | 'de' | 'ja';
export type Location = 'US' | 'UK' | 'EU' | 'CA' | 'AU' | 'IN';
export type VideoQuality = 'auto' | 'sd' | 'hd' | '4k';
export type SubtitlePreference = 'off' | 'auto' | 'always';

interface SettingsContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => Promise<void>;
  language: Language;
  setLanguage: (language: Language) => Promise<void>;
  location: Location;
  setLocation: (location: Location) => Promise<void>;
  videoQuality: VideoQuality;
  setVideoQuality: (quality: VideoQuality) => Promise<void>;
  subtitles: SubtitlePreference;
  setSubtitles: (pref: SubtitlePreference) => Promise<void>;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (enabled: boolean) => Promise<void>;
  pushNotificationsEnabled: boolean;
  setPushNotificationsEnabled: (enabled: boolean) => Promise<void>;
  userEmail?: string;
  setUserEmail: (email: string) => Promise<void>;
  userName?: string;
  setUserName: (name: string) => Promise<void>;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

const STORAGE_KEYS = {
  theme: '@videoflix_theme',
  language: '@videoflix_language',
  location: '@videoflix_location',
  videoQuality: '@videoflix_video_quality',
  subtitles: '@videoflix_subtitles',
  notificationsEnabled: '@videoflix_notifications',
  pushNotificationsEnabled: '@videoflix_push_notifications',
  userEmail: '@videoflix_user_email',
  userName: '@videoflix_user_name',
};

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>('auto');
  const [language, setLanguageState] = useState<Language>('en');
  const [location, setLocationState] = useState<Location>('US');
  const [videoQuality, setVideoQualityState] = useState<VideoQuality>('auto');
  const [subtitles, setSubtitlesState] = useState<SubtitlePreference>('auto');
  const [notificationsEnabled, setNotificationsEnabledState] = useState(true);
  const [pushNotificationsEnabled, setPushNotificationsEnabledState] = useState(true);
  const [userEmail, setUserEmailState] = useState<string | undefined>();
  const [userName, setUserNameState] = useState<string | undefined>();
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved settings from AsyncStorage
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const [
          savedTheme,
          savedLanguage,
          savedLocation,
          savedQuality,
          savedSubtitles,
          savedNotifications,
          savedPushNotifications,
          savedEmail,
          savedName,
        ] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.theme),
          AsyncStorage.getItem(STORAGE_KEYS.language),
          AsyncStorage.getItem(STORAGE_KEYS.location),
          AsyncStorage.getItem(STORAGE_KEYS.videoQuality),
          AsyncStorage.getItem(STORAGE_KEYS.subtitles),
          AsyncStorage.getItem(STORAGE_KEYS.notificationsEnabled),
          AsyncStorage.getItem(STORAGE_KEYS.pushNotificationsEnabled),
          AsyncStorage.getItem(STORAGE_KEYS.userEmail),
          AsyncStorage.getItem(STORAGE_KEYS.userName),
        ]);

        if (savedTheme) setThemeState(savedTheme as ThemeMode);
        if (savedLanguage) setLanguageState(savedLanguage as Language);
        if (savedLocation) setLocationState(savedLocation as Location);
        if (savedQuality) setVideoQualityState(savedQuality as VideoQuality);
        if (savedSubtitles) setSubtitlesState(savedSubtitles as SubtitlePreference);
        if (savedNotifications) setNotificationsEnabledState(JSON.parse(savedNotifications));
        if (savedPushNotifications) setPushNotificationsEnabledState(JSON.parse(savedPushNotifications));
        if (savedEmail) setUserEmailState(savedEmail);
        if (savedName) setUserNameState(savedName);
      } catch (error) {
        console.error('Failed to load settings:', error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadSettings();
  }, []);

  const setTheme = async (newTheme: ThemeMode) => {
    try {
      setThemeState(newTheme);
      await AsyncStorage.setItem(STORAGE_KEYS.theme, newTheme);
    } catch (error) {
      console.error('Failed to save theme:', error);
    }
  };

  const setLanguage = async (newLanguage: Language) => {
    try {
      setLanguageState(newLanguage);
      await AsyncStorage.setItem(STORAGE_KEYS.language, newLanguage);
    } catch (error) {
      console.error('Failed to save language:', error);
    }
  };

  const setLocation = async (newLocation: Location) => {
    try {
      setLocationState(newLocation);
      await AsyncStorage.setItem(STORAGE_KEYS.location, newLocation);
    } catch (error) {
      console.error('Failed to save location:', error);
    }
  };

  const setVideoQuality = async (quality: VideoQuality) => {
    try {
      setVideoQualityState(quality);
      await AsyncStorage.setItem(STORAGE_KEYS.videoQuality, quality);
    } catch (error) {
      console.error('Failed to save video quality:', error);
    }
  };

  const setSubtitles = async (pref: SubtitlePreference) => {
    try {
      setSubtitlesState(pref);
      await AsyncStorage.setItem(STORAGE_KEYS.subtitles, pref);
    } catch (error) {
      console.error('Failed to save subtitles preference:', error);
    }
  };

  const setNotificationsEnabled = async (enabled: boolean) => {
    try {
      setNotificationsEnabledState(enabled);
      await AsyncStorage.setItem(STORAGE_KEYS.notificationsEnabled, JSON.stringify(enabled));
    } catch (error) {
      console.error('Failed to save notifications setting:', error);
    }
  };

  const setPushNotificationsEnabled = async (enabled: boolean) => {
    try {
      setPushNotificationsEnabledState(enabled);
      await AsyncStorage.setItem(STORAGE_KEYS.pushNotificationsEnabled, JSON.stringify(enabled));
    } catch (error) {
      console.error('Failed to save push notifications setting:', error);
    }
  };

  const setUserEmail = async (email: string) => {
    try {
      setUserEmailState(email);
      await AsyncStorage.setItem(STORAGE_KEYS.userEmail, email);
    } catch (error) {
      console.error('Failed to save email:', error);
    }
  };

  const setUserName = async (name: string) => {
    try {
      setUserNameState(name);
      await AsyncStorage.setItem(STORAGE_KEYS.userName, name);
    } catch (error) {
      console.error('Failed to save name:', error);
    }
  };

  if (!isLoaded) {
    return null; // or a loading screen
  }

  return (
    <SettingsContext.Provider
      value={{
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
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
