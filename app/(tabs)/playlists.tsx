import { IconSymbol } from '@/components/ui/icon-symbol';
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from '@/constants/videoTheme';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Playlist {
  id: string;
  title: string;
  description: string;
  videoCount?: string;
  category: string;
  icon: string;
  playlistUrl: string;
}

const PLAYLISTS: Playlist[] = [
  {
    id: '1',
    title: 'Banglay IELTS Sylhet',
    description: 'Comprehensive IELTS training from Sylhet branch',
    category: 'IELTS Training',
    icon: '🎓',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWbvS1-3B5iWFS8KWyWASZvt',
  },
  {
    id: '2',
    title: 'FREE IELTS Class',
    description: 'Free IELTS preparation classes for all levels',
    category: 'Free Content',
    icon: '🆓',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWZl7gTjDBUfYyJEJse6tQVO',
  },
  {
    id: '3',
    title: 'Fun with Math',
    description: 'Make learning mathematics enjoyable and interactive',
    category: 'Academic',
    icon: '🧮',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWYItGXTu3Q60UK00bAXMCYt',
  },
  {
    id: '4',
    title: 'Study Abroad Success',
    description: 'Guidance for studying abroad and visa processing',
    category: 'Study Abroad',
    icon: '🌍',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWZYAAXYrxPXqLpJhZmNWlKj',
  },
  {
    id: '5',
    title: 'Adda with Rashed Bhai',
    description: 'Casual conversations and tips with Rashed Bhai',
    category: 'Miscellaneous',
    icon: '💬',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWbo_QJy24D53v_SVBJCpmCp',
  },
  {
    id: '6',
    title: 'HSC Candidates',
    description: 'Specialized content for HSC exam preparation',
    category: 'HSC Prep',
    icon: '📚',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWYXD4lsvnivjmH1q5yd9hfx',
  },
  {
    id: '7',
    title: 'New Update 2025',
    description: 'Latest updates and announcements for 2025',
    category: 'Updates',
    icon: '⚡',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWbX89gs43KAOK5Z2onoBmaQ',
  },
  {
    id: '8',
    title: 'Offline Campus',
    description: 'Information about offline learning centers',
    category: 'Campus',
    icon: '🏫',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWbg3Z8YsaxHpkImBVDTnfRR',
  },
  {
    id: '9',
    title: 'Speaking Sample Answer',
    description: 'Real IELTS speaking samples and answers',
    category: 'Speaking',
    icon: '🎤',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWam7UxpSsIyCcFmCU3hWFGR',
  },
  {
    id: '10',
    title: 'banglayielts.com',
    description: 'Resources and content from the official website',
    category: 'Resources',
    icon: '🌐',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWZIdQACG5QdPM1dWzAWKCSl',
  },
  {
    id: '11',
    title: 'Amar Partner App | Practice Speaking 24/7',
    description: 'Using Amar Partner App for continuous speaking practice',
    category: 'Tools',
    icon: '📱',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWaJed7uNC0ZAEc7xLBcYro2',
  },
  {
    id: '12',
    title: 'Live with British Council Bangladesh',
    description: 'Live sessions and content from British Council',
    category: 'Live Events',
    icon: '🔴',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWYKsPWrUEMoGrW2h-WP9I5U',
  },
  {
    id: '13',
    title: 'Fun with Rashed Vai',
    description: 'Fun and entertaining content with Rashed Vai',
    category: 'Entertainment',
    icon: '😄',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWZ7Dsa48xDHQUIBPiy0duAj',
  },
  {
    id: '14',
    title: 'IELTS Psychology',
    description: 'Understanding the psychology behind IELTS exam',
    category: 'Psychology',
    icon: '🧠',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWaNszJTSKfAfNt3FbRycI4A',
  },
  {
    id: '15',
    title: "Let's talk about Life",
    description: 'Life discussions and motivational content',
    category: 'Motivation',
    icon: '✨',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWaoHCafSxNCXRPJModV4ONv',
  },
  {
    id: '16',
    title: 'Private Batch Review',
    description: 'Reviews and testimonials from private batch students',
    category: 'Reviews',
    icon: '⭐',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWYfwBC_TdAChlIa3PIsj2PL',
  },
  {
    id: '17',
    title: 'New Online Private Batch',
    description: 'Details about the new online private batch program',
    category: 'Courses',
    icon: '💻',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWYekTx4wLf0UnWTosL_gG3t',
  },
  {
    id: '18',
    title: 'Yes No Not Given',
    description: 'IELTS Reading True False Not Given question type',
    category: 'Reading',
    icon: '📖',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWZ6i-wnZtvWX03EGG82Nwby',
  },
  {
    id: '19',
    title: 'GT Writing Task 1',
    description: 'General Training Writing Task 1 preparation',
    category: 'Writing',
    icon: '✍️',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWY9LZAOmE4cFIUltCfN0gH9',
  },
  {
    id: '20',
    title: 'Others (IELTS Related)',
    description: 'Various other IELTS-related content',
    category: 'Miscellaneous',
    icon: '📌',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWY6kYXWbgjzKyJX9t9NDxqd',
  },
  {
    id: '21',
    title: 'Lessons from Real Life',
    description: 'Real-life lessons and applications',
    category: 'Life Lessons',
    icon: '💡',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWbtatHuwzYg5fNwrrn5J2U2',
  },
  {
    id: '22',
    title: 'Short Answer Question - Reading',
    description: 'IELTS Reading Short Answer Question practice',
    category: 'Reading',
    icon: '❓',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWbVbUHo2LqWswVmYFEX8T98',
  },
  {
    id: '23',
    title: 'Fun with Vocabulary',
    description: 'Make vocabulary learning fun and engaging',
    category: 'Vocabulary',
    icon: '📚',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWagNsDzmznJLhmrzAEZhQLk',
  },
  {
    id: '24',
    title: 'Other Preparation Tips',
    description: 'General IELTS preparation tips and tricks',
    category: 'Tips',
    icon: '💡',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWbaPCxGqe4gRdKHnZoh8r4B',
  },
  {
    id: '25',
    title: 'Legal Action for Fraudsters',
    description: 'Important information about fraud prevention',
    category: 'Safety',
    icon: '⚖️',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWZAweN0oKzGHPQGOMLyAegI',
  },
  {
    id: '26',
    title: 'IELTS Recent Updates',
    description: 'Recent updates in IELTS exam patterns',
    category: 'Updates',
    icon: '📢',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWZwhC1l4VSWG4u9M_kY2qBh',
  },
  {
    id: '27',
    title: 'University Application & Visa Processing',
    description: 'Complete guide for university and visa applications',
    category: 'Study Abroad',
    icon: '📋',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLZKbrEs8WcWYc2s-Sp5iM7JvdQgEWKdjM',
  },
];

const CATEGORIES = Array.from(new Set(PLAYLISTS.map(p => p.category)));

export default function PlaylistsScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredPlaylists = selectedCategory
    ? PLAYLISTS.filter(p => p.category === selectedCategory)
    : PLAYLISTS;

  // Extract playlist ID from YouTube URL
  const getPlaylistId = (url: string): string => {
    const match = url.match(/list=([^&]+)/);
    return match ? match[1] : '';
  };

  const renderPlaylistCard = ({ item }: { item: Playlist }) => {
    const playlistId = getPlaylistId(item.playlistUrl);

    return (
      <TouchableOpacity
        onPress={() => {
          router.push({
            pathname: '/playlistDetail',
            params: {
              playlistId: playlistId,
              playlistTitle: item.title,
            },
          });
        }}
        style={styles.playlistCard}
        activeOpacity={0.75}
      >
        <View style={styles.playlistCardContent}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>{item.icon}</Text>
          </View>
          <View style={styles.cardTextContainer}>
            <Text style={styles.playlistTitle} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.playlistDescription} numberOfLines={2}>
              {item.description}
            </Text>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{item.category}</Text>
            </View>
          </View>
          <IconSymbol name="chevron.right" size={20} color={COLORS.primary} />
        </View>
      </TouchableOpacity>
    );
  };

  const renderCategoryButton = (category: string) => {
    const isSelected = selectedCategory === category;
    return (
      <TouchableOpacity
        key={category}
        onPress={() => setSelectedCategory(isSelected ? null : category)}
        style={[styles.categoryButton, isSelected && styles.categoryButtonActive]}
        activeOpacity={0.7}
      >
        <Text
          style={[styles.categoryButtonText, isSelected && styles.categoryButtonTextActive]}
          numberOfLines={1}
        >
          {category}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerIcon}>📺</Text>
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Playlists</Text>
            <Text style={styles.headerSubtitle}>{filteredPlaylists.length} playlists available</Text>
          </View>
        </View>
      </View>

      {/* Categories Filter */}
      <ScrollView
        style={styles.categoriesContainer}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContent}
      >
        <TouchableOpacity
          onPress={() => setSelectedCategory(null)}
          style={[styles.categoryButton, !selectedCategory && styles.categoryButtonActive]}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.categoryButtonText,
              !selectedCategory && styles.categoryButtonTextActive,
            ]}
            numberOfLines={1}
          >
            All
          </Text>
        </TouchableOpacity>
        {CATEGORIES.map(renderCategoryButton)}
      </ScrollView>

      {/* Playlists List */}
      <FlatList
        data={filteredPlaylists}
        renderItem={renderPlaylistCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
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
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  headerIcon: {
    fontSize: 32,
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
  categoriesContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  categoriesContent: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  categoryButton: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  categoryButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryButtonText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  categoryButtonTextActive: {
    color: COLORS.text,
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    gap: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  playlistCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.small,
  },
  playlistCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  icon: {
    fontSize: 28,
  },
  cardTextContainer: {
    flex: 1,
  },
  playlistTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  playlistDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '400',
    marginBottom: SPACING.sm,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: 'rgba(255, 107, 53, 0.2)',
  },
  categoryText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '600',
  },
});
