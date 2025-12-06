import Slider from '@react-native-community/slider';
import { AVPlaybackStatus, Video } from 'expo-av';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Animated, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';

// Define COLORS, BORDER_RADIUS, SHADOWS, and SPACING or import them from your theme/constants file
const COLORS = {
  primary: '#007AFF',
  secondary: '#5856D6',
  background: '#000',
  text: '#fff',
  textSecondary: '#ccc',
};

const BORDER_RADIUS = {
  md: 8,
  lg: 16,
};

const SHADOWS = {
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
};

const SPACING = {
  md: 12,
  lg: 20,
};

type VideoPlayerProps = {
  source: { uri: string } | number;
  poster?: string;
  style?: any;
  title?: string;
};

export default function VideoPlayer({ source, poster, style, title }: VideoPlayerProps) {
  const video = useRef<Video | null>(null);
  const [status, setStatus] = useState<AVPlaybackStatus | null>(null);
  const [isBuffering, setIsBuffering] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [ytPlaying, setYtPlaying] = useState(false);
  const [ytState, setYtState] = useState<string | null>(null);
  const controlsOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    return () => {
      // unload on unmount
      video.current?.unloadAsync();
    };
  }, []);

  const onPlayPause = async () => {
    // If source is a YouTube URL, toggle ytPlaying
    const uri = typeof source === 'object' && 'uri' in source ? source.uri : '';
    if (uri && isYouTubeUrl(uri)) {
      setYtPlaying((p) => !p);
      return;
    }

    if (!status || !('isPlaying' in status)) return;
    if (status.isPlaying) {
      await video.current?.pauseAsync();
    } else {
      await video.current?.playAsync();
    }
  };

  const onSeek = async (value: number) => {
    if (!status || !('durationMillis' in status)) return;
    const position = value * (status.durationMillis ?? 0);
    await video.current?.setPositionAsync(Math.floor(position));
  };

  const onFullscreen = async () => {
    try {
      if (Platform.OS === 'web') {
        const el = (video.current as any)?._videoElement as HTMLVideoElement | undefined;
        if (el && el.requestFullscreen) await el.requestFullscreen();
      } else {
        if (status && 'isPlaying' in status && !status.isPlaying) await video.current?.playAsync();
        await video.current?.presentFullscreenPlayer();
      }
    } catch (e) {
      console.warn('Fullscreen not supported', e);
    }
  };

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleControls = () => {
    setShowControls(!showControls);
  };

  useEffect(() => {
    Animated.timing(controlsOpacity, {
      toValue: showControls ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [showControls]);

  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity activeOpacity={1} onPress={toggleControls} style={styles.videoWrapper}>
        {isYouTubeSource(source) ? (
          // Render YouTube iframe player
        <View style={styles.youtubeWrapper}>
            <YoutubePlayer
                height={typeof styles.video.height === 'number' ? (styles.video.height as number) : 240}
                play={ytPlaying}
                videoId={getYouTubeId(typeof source === 'object' ? source.uri : String(source))}
                onChangeState={(
                    state: 'unstarted' | 'ended' | 'playing' | 'paused' | 'buffering' | 'cued' | string
                ) => {
                    setYtState(state);
                    // map playing state
                    if (state === 'playing') setYtPlaying(true);
                    if (state === 'paused' || state === 'ended') setYtPlaying(false);
                }}
            />
        </View>
        ) : (
          <>
            <Video
              ref={ref => {
                video.current = ref;
              }}
              source={source}
              style={styles.video}
              useNativeControls={false}
              resizeMode={'contain' as any}
              shouldPlay={false}
              onPlaybackStatusUpdate={s => {
                setStatus(s);
                setIsBuffering(!!(s && 'isBuffering' in s && s.isBuffering));
              }}
              posterSource={poster ? { uri: poster } : undefined}
            />

            {/* Animated Control Overlay */}
            <Animated.View style={[styles.controlOverlay, { opacity: controlsOpacity }]}>
              {/* Top Gradient Bar */}
              <View style={styles.topGradient}>
                {title && <Text style={styles.videoTitle}>{title}</Text>}
              </View>

              {/* Center Play Button */}
              {status && 'isPlaying' in status && !status.isPlaying && (
                <TouchableOpacity onPress={onPlayPause} style={styles.centerPlayButton}>
                  <Text style={styles.playIcon}>▶</Text>
                </TouchableOpacity>
              )}

              {/* Bottom Control Bar */}
              <View style={styles.bottomBar}>
                {/* Progress Bar */}
                {status && 'durationMillis' in status ? (
                  <View style={styles.progressContainer}>
                    <Slider
                      style={styles.slider}
                      value={status.positionMillis / (status.durationMillis ?? 1)}
                      onValueChange={onSeek}
                      minimumTrackTintColor={COLORS.primary}
                      maximumTrackTintColor="rgba(255,255,255,0.3)"
                    />
                    <View style={styles.timeContainer}>
                      <Text style={styles.timeText}>
                        {formatTime(status.positionMillis ?? 0)} / {formatTime(status.durationMillis ?? 0)}
                      </Text>
                    </View>
                  </View>
                ) : null}

                {/* Control Buttons */}
                <View style={styles.buttonRow}>
                  <TouchableOpacity onPress={onPlayPause} style={[styles.controlButton, styles.playButton]}>
                    <Text style={styles.buttonText}>
                      {status && 'isPlaying' in status && status.isPlaying ? '⏸' : '▶'}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={onFullscreen} style={[styles.controlButton, styles.fullscreenButton]}>
                    <Text style={styles.buttonText}>⛶</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Animated.View>

            {/* Buffer Indicator */}
            {isBuffering && (
              <View style={styles.bufferOverlay} pointerEvents="none">
                <ActivityIndicator size="large" color={COLORS.primary} />
              </View>
            )}
          </>
        )}
      </TouchableOpacity>
    </View>
  );
}

// Helpers
function isYouTubeUrl(url: string) {
  return /youtube\.com|youtu\.be/.test(url);
}

function isYouTubeSource(source: { uri: string } | number) {
  if (typeof source === 'number') return false;
  return isYouTubeUrl(source.uri);
}

function getYouTubeId(url: string) {
  // supports youtu.be/ID and v=ID
  const byId = url.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  return byId ? byId[1] : url;
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.medium,
  },
  videoWrapper: {
    width: '100%',
    aspectRatio: 16 / 9,
    position: 'relative',
  },
  youtubeWrapper: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.background,
  },
  controlOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  topGradient: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
    backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6), transparent)',
  },
  videoTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  },
  centerPlayButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    ...SHADOWS.large,
  },
  playIcon: {
    fontSize: 24,
    color: COLORS.text,
    marginLeft: 3,
  },
  bottomBar: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: SPACING.md,
  },
  progressContainer: {
    marginBottom: SPACING.md,
  },
  slider: {
    width: '100%',
    height: 30,
  },
  timeContainer: {
    alignItems: 'flex-end',
  },
  timeText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: SPACING.md,
  },
  controlButton: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 50,
  },
  playButton: {
    backgroundColor: COLORS.primary,
    flex: 1,
  },
  fullscreenButton: {
    backgroundColor: COLORS.secondary,
    flex: 1,
  },
  buttonText: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '600',
  },
  bufferOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
});
