import VideoPlayer from '@/components/VideoPlayer';
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from '@/constants/videoTheme';
import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const SAMPLE_VIDEOS = [
  {
    id: '1',
    title: 'Big Buck Bunny',
    duration: '9:56',
    views: '2.5M',
    rating: 4.8,
    uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    poster: 'https://peach.blender.org/wp-content/uploads/title_anouncement.jpg?x11217',
    description: 'Follow a giant bunny rabbit in this colorful 3D adventure.',
  },
  {
    id: '2',
    title: 'Sintel',
    duration: '14:48',
    views: '1.8M',
    rating: 4.7,
    uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    poster: 'https://durian.blender.org/wp-content/uploads/2010/05/sintel_poster.jpg',
    description: 'An epic fantasy adventure with breathtaking visuals.',
  },
  {
    id: '3',
    title: 'Tears of Steel',
    duration: '12:14',
    views: '1.2M',
    rating: 4.6,
    uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    poster: 'https://mango.blender.org/wp-content/uploads/2013/05/tears_of_steel_poster.jpg',
    description: 'A sci-fi thriller exploring themes of time and memory.',
  },
  {
    id: '4',
    title: 'Blender Open Movie',
    duration: '15:32',
    views: '980K',
    rating: 4.5,
    uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    poster: 'https://elephantsdream.blender.org/wp-content/uploads/ed_main.jpg',
    description: 'A visually stunning showcase of CG animation.',
  },
  {
    id: '5',
    title: 'Spring',
    duration: '7:22',
    views: '750K',
    rating: 4.9,
    uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    poster: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg',
    description: 'A beautiful seasonal transformation video.',
  },
];

export default function VideoListScreen() {
  const [selected, setSelected] = useState(SAMPLE_VIDEOS[0]);

  const renderPlaylistCard = ({ item, index }: any) => {
    const isSelected = item.id === selected.id;

    return (
      <TouchableOpacity
        onPress={() => setSelected(item)}
        style={[styles.card, isSelected && styles.cardSelected]}
        activeOpacity={0.8}
      >
        <View style={styles.cardImageWrapper}>
          <Image source={{ uri: item.poster }} style={styles.cardImage} />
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
                <Text style={styles.rating}>⭐ {item.rating}</Text>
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

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🎬 VideoFlix</Text>
        <Text style={styles.headerSubtitle}>Premium Video Player by Jubayer Fahim</Text>
      </View>

      {/* Featured Player */}
      <VideoPlayer
        source={{ uri: selected.uri }}
        poster={selected.poster}
        title={selected.title}
        style={styles.player}
      />

      {/* Featured Info */}
      <View style={styles.featuredInfo}>
        <Text style={styles.featuredTitle}>{selected.title}</Text>
        <Text style={styles.featuredDescription}>{selected.description}</Text>
        <View style={styles.featuredStats}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{selected.views}</Text>
            <Text style={styles.statLabel}>Views</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>⭐ {selected.rating}</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{selected.duration}</Text>
            <Text style={styles.statLabel}>Duration</Text>
          </View>
        </View>
      </View>

      {/* Playlist Label */}
      <Text style={styles.playlistLabel}>📽 Recommended Videos</Text>

      {/* Vertical Playlist */}
      <FlatList
        data={SAMPLE_VIDEOS}
        keyExtractor={item => item.id}
        scrollEnabled={true}
        contentContainerStyle={styles.playlistContainer}
        renderItem={renderPlaylistCard}
        showsVerticalScrollIndicator={false}
      />
    </View>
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
  player: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
  },
  featuredInfo: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  featuredTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  featuredDescription: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: SPACING.md,
  },
  featuredStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: COLORS.surfaceLight,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  playlistLabel: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
  },
  playlistContainer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
    gap: SPACING.md,
  },
  card: {
    marginBottom: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
    ...SHADOWS.small,
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surfaceLight,
  },
  cardImageWrapper: {
    position: 'relative',
    width: '100%',
    aspectRatio: 16 / 9,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '100%',
    justifyContent: 'flex-end',
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
  },
  cardInfo: {
    gap: SPACING.sm,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 20,
  },
  cardMeta: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  cardDuration: {
    color: COLORS.tertiary,
    fontSize: 12,
    fontWeight: '600',
  },
  cardViews: {
    color: COLORS.tertiary,
    fontSize: 12,
    fontWeight: '600',
  },
  cardRating: {
    marginTop: SPACING.xs,
  },
  rating: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  cardDescription: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 18,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  selectedBadge: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  selectedBadgeText: {
    color: COLORS.text,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
