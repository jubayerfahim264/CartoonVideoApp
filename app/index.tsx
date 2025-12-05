import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Film, Settings } from 'lucide-react-native';
import React, { useCallback } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BannerAd } from '@/components/BannerAd';
import { videos } from '@/mocks/videos';

export default function HomeScreen() {
  const router = useRouter();

  const handleVideoPress = useCallback((videoId: string) => {
    console.log('Opening video:', videoId);
    router.push({ pathname: '/player', params: { videoId } });
  }, [router]);

  const handleSettingsPress = useCallback(() => {
    console.log('Navigating to settings');
    router.push('/settings');
  }, [router]);

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.headerLeft}>
              <Film size={32} color="#fff" strokeWidth={2.5} />
              <Text style={styles.headerTitle}>VideoStream</Text>
            </View>
            <Pressable
              testID="open-settings-button"
              accessibilityRole="button"
              accessibilityLabel="Open settings"
              style={({ pressed }) => [styles.settingsButton, pressed && styles.settingsButtonPressed]}
              onPress={handleSettingsPress}
            >
              <Settings size={22} color="#fff" strokeWidth={2.5} />
            </Pressable>
          </View>
        </View>

        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <BannerAd size="standard" />
          <View style={styles.grid}>
            {videos.map((video: { id: string; thumbnail: string; duration: string; title: string; description: string }) => (
              <Pressable
                key={video.id}
                style={({ pressed }) => [
                  styles.videoCard,
                  pressed && styles.videoCardPressed,
                ]}
                onPress={() => handleVideoPress(video.id)}
              >
                <View style={styles.thumbnailContainer}>
                  <Image
                    source={{ uri: video.thumbnail }}
                    style={styles.thumbnail}
                    contentFit="cover"
                  />
                  <View style={styles.durationBadge}>
                    <Text style={styles.durationText}>{video.duration}</Text>
                  </View>
                </View>
                <View style={styles.videoInfo}>
                  <Text style={styles.videoTitle} numberOfLines={2}>
                    {video.title}
                  </Text>
                  <Text style={styles.videoDescription} numberOfLines={2}>
                    {video.description}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
          <View style={styles.bottomAdContainer}>
            <BannerAd size="medium" />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: '#fff',
    letterSpacing: -0.5,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  grid: {
    gap: 16,
  },
  videoCard: {
    backgroundColor: '#151515',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1f1f1f',
  },
  videoCardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  thumbnailContainer: {
    position: 'relative',
    width: '100%',
    aspectRatio: 16 / 9,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  durationText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600' as const,
  },
  videoInfo: {
    padding: 16,
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#fff',
    marginBottom: 6,
  },
  videoDescription: {
    fontSize: 14,
    color: '#999',
    lineHeight: 20,
  },
  settingsButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  settingsButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.96 }],
  },
  bottomAdContainer: {
    marginTop: 24,
    marginBottom: 16,
  },
});
