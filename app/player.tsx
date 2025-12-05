import { AVPlaybackStatus, Video as ExpoVideo, ResizeMode } from 'expo-av';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Maximize, Minimize, Pause, Play, RotateCw, Volume2, VolumeX } from 'lucide-react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useInterstitialAd } from '@/components/InterstitialAd';
import { videos } from '@/mocks/videos';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function PlayerScreen() {
  const router = useRouter();
  const { videoId } = useLocalSearchParams<{ videoId: string }>();
  const videoRef = useRef<ExpoVideo>(null);
  
  const video = videos.find(v => v.id === videoId);
  
  const { show: showInterstitialAd, AdModal } = useInterstitialAd({
    onAdClosed: () => {
      console.log('Interstitial ad closed, returning to home');
      router.back();
    },
    onAdFailedToLoad: () => {
      console.log('Failed to load ad, returning to home');
      router.back();
    },
  });
  
  const [status, setStatus] = useState<AVPlaybackStatus | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const controlsOpacity = useRef(new Animated.Value(1)).current;
  const hideControlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    console.log('Player mounted for video:', videoId);
    return () => {
      console.log('Player unmounted');
      if (hideControlsTimeoutRef.current) {
        clearTimeout(hideControlsTimeoutRef.current);
      }
    };
  }, [videoId]);

  const hideControls = useCallback(() => {
    Animated.timing(controlsOpacity, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setShowControls(false));
  }, [controlsOpacity]);

  const scheduleHideControls = useCallback(() => {
    if (hideControlsTimeoutRef.current) {
      clearTimeout(hideControlsTimeoutRef.current);
    }
    hideControlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        hideControls();
      }
    }, 3000) as unknown as NodeJS.Timeout;
  }, [isPlaying, hideControls]);

  const displayControls = useCallback(() => {
    setShowControls(true);
    Animated.timing(controlsOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
    scheduleHideControls();
  }, [controlsOpacity, scheduleHideControls]);

  const handlePlaybackStatusUpdate = useCallback((newStatus: AVPlaybackStatus) => {
    setStatus(newStatus);
    if (newStatus.isLoaded) {
      setIsPlaying(newStatus.isPlaying);
    }
  }, []);

  const togglePlayPause = useCallback(async () => {
    console.log('Toggle play/pause');
    if (!videoRef.current || !status || !('isLoaded' in status && status.isLoaded)) {
      return;
    }
    
    if (isPlaying) {
      await videoRef.current.pauseAsync();
    } else {
      await videoRef.current.playAsync();
      scheduleHideControls();
    }
  }, [isPlaying, status, scheduleHideControls]);

  const toggleMute = useCallback(async () => {
    console.log('Toggle mute');
    if (!videoRef.current) return;
    await videoRef.current.setIsMutedAsync(!isMuted);
    setIsMuted(!isMuted);
  }, [isMuted]);

  const handleRewind = useCallback(async () => {
    console.log('Rewind 10s');
    if (!videoRef.current || !status || !('isLoaded' in status && status.isLoaded)) {
      return;
    }
    const newPosition = Math.max(0, status.positionMillis - 10000);
    await videoRef.current.setPositionAsync(newPosition);
  }, [status]);

  const handleForward = useCallback(async () => {
    console.log('Forward 10s');
    if (!videoRef.current || !status || !('isLoaded' in status && status.isLoaded)) {
      return;
    }
    const newPosition = Math.min(status.durationMillis || 0, status.positionMillis + 10000);
    await videoRef.current.setPositionAsync(newPosition);
  }, [status]);

  const toggleFullscreen = useCallback(() => {
    console.log('Toggle fullscreen');
    setIsFullscreen(!isFullscreen);
  }, [isFullscreen]);

  const handleBack = useCallback(() => {
    console.log('Back to library, showing ad');
    showInterstitialAd();
  }, [showInterstitialAd]);

  const formatTime = (millis: number) => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleScreenPress = useCallback(() => {
    if (showControls) {
      if (hideControlsTimeoutRef.current) {
        clearTimeout(hideControlsTimeoutRef.current);
      }
      hideControls();
    } else {
      displayControls();
    }
  }, [showControls, displayControls, hideControls]);

  if (!video) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Video not found</Text>
        <Pressable style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const progress = status && 'isLoaded' in status && status.isLoaded && status.durationMillis
    ? status.positionMillis / status.durationMillis
    : 0;

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <Pressable 
        style={styles.videoContainer}
        onPress={handleScreenPress}
      >
        <ExpoVideo
          ref={videoRef}
          source={{ uri: String(video.url) }}
          style={isFullscreen ? styles.videoFullscreen : styles.video}
          resizeMode={ResizeMode.CONTAIN}
          shouldPlay={false}
          onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
          useNativeControls={false}
        />

        {showControls && (
          <Animated.View style={[styles.controlsOverlay, { opacity: controlsOpacity }]}>
            <SafeAreaView style={styles.controls} edges={['top', 'bottom']}>
              <View style={styles.topControls}>
                <Pressable
                  style={({ pressed }) => [styles.controlButton, pressed && styles.controlButtonPressed]}
                  onPress={handleBack}
                >
                  <ChevronLeft size={28} color="#fff" strokeWidth={2.5} />
                </Pressable>
                <View style={styles.videoTitleContainer}>
                  <Text style={styles.videoTitle} numberOfLines={1}>{video.title}</Text>
                </View>
                <Pressable
                  style={({ pressed }) => [styles.controlButton, pressed && styles.controlButtonPressed]}
                  onPress={toggleFullscreen}
                >
                  {isFullscreen ? (
                    <Minimize size={24} color="#fff" strokeWidth={2.5} />
                  ) : (
                    <Maximize size={24} color="#fff" strokeWidth={2.5} />
                  )}
                </Pressable>
              </View>

              <View style={styles.centerControls}>
                <Pressable
                  style={({ pressed }) => [styles.seekButton, pressed && styles.controlButtonPressed]}
                  onPress={handleRewind}
                >
                  <RotateCw size={32} color="#fff" strokeWidth={2.5} style={{ transform: [{ scaleX: -1 }] }} />
                  <Text style={styles.seekText}>10</Text>
                </Pressable>

                <Pressable
                  style={({ pressed }) => [styles.playButton, pressed && styles.controlButtonPressed]}
                  onPress={togglePlayPause}
                >
                  {isPlaying ? (
                    <Pause size={48} color="#fff" strokeWidth={2.5} fill="#fff" />
                  ) : (
                    <Play size={48} color="#fff" strokeWidth={2.5} fill="#fff" />
                  )}
                </Pressable>

                <Pressable
                  style={({ pressed }) => [styles.seekButton, pressed && styles.controlButtonPressed]}
                  onPress={handleForward}
                >
                  <RotateCw size={32} color="#fff" strokeWidth={2.5} />
                  <Text style={styles.seekText}>10</Text>
                </Pressable>
              </View>

              <View style={styles.bottomControls}>
                <View style={styles.progressContainer}>
                  <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
                  </View>
                  <View style={styles.timeContainer}>
                    <Text style={styles.timeText}>
                      {status && 'isLoaded' in status && status.isLoaded
                        ? formatTime(status.positionMillis)
                        : '0:00'}
                    </Text>
                    <Text style={styles.timeText}>
                      {status && 'isLoaded' in status && status.isLoaded && status.durationMillis
                        ? formatTime(status.durationMillis)
                        : video.duration}
                    </Text>
                  </View>
                </View>

                <Pressable
                  style={({ pressed }) => [styles.controlButton, pressed && styles.controlButtonPressed]}
                  onPress={toggleMute}
                >
                  {isMuted ? (
                    <VolumeX size={24} color="#fff" strokeWidth={2.5} />
                  ) : (
                    <Volume2 size={24} color="#fff" strokeWidth={2.5} />
                  )}
                </Pressable>
              </View>
            </SafeAreaView>
          </Animated.View>
        )}
      </Pressable>
      <AdModal />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  videoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH * 9 / 16,
  },
  videoFullscreen: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  controlsOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  controls: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topControls: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  videoTitleContainer: {
    flex: 1,
    marginHorizontal: 16,
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#fff',
  },
  centerControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 48,
  },
  bottomControls: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 16,
  },
  controlButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  controlButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  seekButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  seekText: {
    position: 'absolute',
    fontSize: 12,
    fontWeight: '700' as const,
    color: '#fff',
  },
  progressContainer: {
    gap: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 2,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontSize: 13,
    color: '#fff',
    fontWeight: '500' as const,
  },
  errorContainer: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: '#fff',
    marginBottom: 24,
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600' as const,
  },
});
