import VideoPlayer from '@/components/VideoPlayer';
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from '@/constants/videoTheme';
import { fetchPlaylistVideos, YouTubeVideo } from '@/services/youtubeService';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface VideoData extends YouTubeVideo {
  uri?: string; // Video URL for playback
  rating?: number;
}

export default function PlaylistDetailScreen() {
  const { playlistId, playlistTitle } = useLocalSearchParams();
  const [videos, setVideos] = useState<VideoData[]>([]);
  const [selected, setSelected] = useState<VideoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (playlistId) {
      loadPlaylistVideos();
    }
  }, [playlistId]);

  const loadPlaylistVideos = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedVideos = await fetchPlaylistVideos(playlistId as string);
      
      // Add video URLs and ratings to fetched videos
      const videosWithData = fetchedVideos.map((video) => ({
        ...video,
        uri: video.playableUrl || getVideoUrl(video.videoUrl),
        rating: 4.5 + Math.random() * 0.4,
      }));

      setVideos(videosWithData);
      // Don't select first video by default - wait for user click
      setSelected(null);
    } catch (err) {
      setError('Failed to load videos. Please try again.');
      console.error('Error loading playlist videos:', err);
    } finally {
      setLoading(false);
    }
  };

  // Convert YouTube URL to playable video URL
  const getVideoUrl = (youtubeUrl: string): string => {
    // Extract video ID from YouTube URL if needed
    // For now, return the URL as is - in production this would convert to playable format
    return youtubeUrl;
  };

  const renderVideoCard = ({ item }: { item: VideoData }) => {
    const isSelected = item.id === selected?.id;

    return (
      <TouchableOpacity
        onPress={(e: any) => {
          // On web the click may bubble to parent Links; stop propagation to ensure
          // we select the video for in-app playback instead of opening external URLs.
          e?.stopPropagation?.();
          setSelected(item);
        }}
        style={[styles.card, isSelected && styles.cardSelected]}
        activeOpacity={0.8}
      >
        <View style={styles.cardImageWrapper}>
          <Image source={{ uri: item.thumbnail }} style={styles.cardImage} />
          <View
            style={[
              styles.cardGradient,
              {
                backgroundImage: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.8))',
              },
            ]}
          >
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle} numberOfLines={2}>
                {item.title}
              </Text>
              <View style={styles.cardMeta}>
                <Text style={styles.cardDuration}>⏱ {item.duration}</Text>
                <Text style={styles.cardViews}>👁 {item.views}</Text>
              </View>
              <View style={styles.cardRating}>
                <Text style={styles.rating}>⭐ {item.rating?.toFixed(1) || '4.8'}</Text>
              </View>
            </View>
          </View>
          {isSelected && (
            <View style={styles.selectedBadge}>
              <Text style={styles.selectedBadgeText}>NOW PLAYING</Text>
            </View>
          )}
        </View>
        <Text style={styles.cardDescription} numberOfLines={2}>
          {item.description}
        </Text>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading videos...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>❌ {error}</Text>
        <TouchableOpacity onPress={loadPlaylistVideos} style={styles.retryButton}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Featured Player - Only show if video selected */}
      {selected && selected.uri ? (
        <View style={styles.playerSection}>
          <VideoPlayer 
            source={{ uri: selected.uri }}
            poster={selected.thumbnail}
            title={selected.title}
          />

          {/* Featured Info */}
          <View style={styles.featuredInfo}>
            <Text style={styles.featuredTitle}>{selected.title}</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Views</Text>
              <Text style={styles.infoValue}>{selected.views}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Rating</Text>
              <Text style={styles.infoValue}>⭐ {selected.rating?.toFixed(1) || '4.8'}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Duration</Text>
              <Text style={styles.infoValue}>{selected.duration}</Text>
            </View>
            <Text style={styles.descriptionText}>{selected.description}</Text>
          </View>
        </View>
      ) : (
        <View style={styles.noVideoSelected}>
          <Text style={styles.noVideoText}>👆 Select a video to play</Text>
        </View>
      )}

      {/* Playlist Header */}
      <View style={styles.playlistHeader}>
        <Text style={styles.playlistTitle}>📺 {playlistTitle}</Text>
        <Text style={styles.videoCount}>{videos.length} videos in playlist</Text>
      </View>

      {/* Playlist Videos */}
      <View style={styles.videosContainer}>
        {videos.map((video) => renderVideoCard({ item: video }))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
  },
  playerSection: {
    paddingBottom: SPACING.lg,
  },
  playlistHeader: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  playlistTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  videoCount: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '400',
  },
  videosContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  noVideoSelected: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xxl,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 107, 53, 0.05)',
    marginHorizontal: SPACING.lg,
    marginVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    minHeight: 150,
  },
  noVideoText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  card: {
    marginBottom: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  cardImageWrapper: {
    position: 'relative',
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: COLORS.surface,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardGradient: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
    padding: SPACING.md,
  },
  cardInfo: {
    gap: SPACING.sm,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
  },
  cardMeta: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  cardDuration: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '500',
  },
  cardViews: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '500',
  },
  cardRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  rating: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  selectedBadge: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
  },
  selectedBadgeText: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: '700',
  },
  cardDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '400',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  featuredInfo: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    marginTop: SPACING.lg,
  },
  featuredTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  infoLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  infoValue: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  descriptionText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '400',
    marginTop: SPACING.md,
    lineHeight: 18,
  },
  loadingText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '500',
    marginTop: SPACING.lg,
  },
  errorText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  retryButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginTop: SPACING.lg,
  },
  retryButtonText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
  },
});
