
export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  views: string;
  uploadedAt: string;
  channelName: string;
  videoUrl: string;     // YouTube watch link
  playableUrl: string;  // Direct playable link (mocked)
}

// ✅ Sample playable URLs (pretend these are MP4s)
const PLAYABLE_VIDEO_IDS: string[] = [
  '1SMZBllaYlI',
  '2bwACVsnKoc',
  '3bwACVsnKoc',
  '4bwACVsnKoc',
  '5bwACVsnKoc',
];

// ✅ Utility: Generate thumbnail from YouTube link
const getThumbnail = (url: string): string => {
  const videoId = url.split('v=')[1]?.split('&')[0] || 'placeholder';
  return `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
};

// ✅ Reusable helper for mock video creation
const createVideo = (
  id: string,
  title: string,
  description: string,
  url: string,
  duration: string,
  views: string,
  uploadedAt: string,
  channelName: string = 'Banglay IELTS'
): YouTubeVideo => ({
  id,
  title,
  description,
  thumbnail: getThumbnail(url),
  duration,
  views,
  uploadedAt,
  channelName,
  videoUrl: url,
  playableUrl: url, // same in mock, replace with real MP4 link later
});

// ✅ Mock Playlists Data
const MOCK_VIDEOS_BY_PLAYLIST: Record<string, YouTubeVideo[]> = {
  // IELTS Speaking Playlist
  'PLZKbrEs8WcWbvS1-3B5iWFS8KWyWASZvt': [
    createVideo(
      'vid1',
      'IELTS Speaking Full Test | Real Exam Experience',
      'Complete IELTS speaking practice test with real exam patterns and tips.',
      `https://www.youtube.com/watch?v=${PLAYABLE_VIDEO_IDS[0]}`,
      '12:45',
      '156K',
      '2 weeks ago'
    ),
    createVideo(
      'vid2',
      'Band 8 Speaking Sample | Tips & Tricks',
      'Learn how to score Band 8 in IELTS Speaking with proven techniques.',
      'https://www.youtube.com/watch?v=LAqDcF7XAqE',
      '15:30',
      '234K',
      '1 week ago'
    ),
    createVideo(
      'vid3',
      'Common IELTS Speaking Mistakes',
      'Avoid these 10 common mistakes that lower your IELTS speaking score.',
      'https://www.youtube.com/watch?v=xkcuQVdh1Xs',
      '18:15',
      '389K',
      '3 days ago'
    ),
    createVideo(
      'vid4',
      'Vocabulary Boost for IELTS | Part 1',
      'Essential vocabulary words for IELTS Speaking Part 1.',
      'https://www.youtube.com/watch?v=kKcBhngB1pE',
      '22:00',
      '512K',
      '5 days ago'
    ),
    createVideo(
      'vid5',
      'IELTS Reading Strategy | Time Management',
      'Master IELTS Reading with effective time management strategies.',
      'https://www.youtube.com/watch?v=Z-WgEu8kbjw',
      '19:45',
      '278K',
      '1 week ago'
    ),
  ],

  // FREE IELTS Classes Playlist
  'PLZKbrEs8WcWZl7gTjDBUfYyJEJse6tQVO': [
    createVideo(
      'free1',
      'FREE IELTS Class - Writing Task 1',
      'Complete free IELTS Writing Task 1 tutorial for beginners.',
      'https://www.youtube.com/watch?v=2bwACVsnKoc',
      '24:30',
      '890K',
      '2 weeks ago'
    ),
    createVideo(
      'free2',
      'FREE IELTS Class - Listening Tips',
      'Effective listening strategies for IELTS exam.',
      'https://www.youtube.com/watch?v=KY5Tgk6geYU',
      '18:20',
      '623K',
      '10 days ago'
    ),
    createVideo(
      'free3',
      'FREE IELTS Class - Reading Strategies',
      'Master reading comprehension with proven strategies.',
      'https://www.youtube.com/watch?v=c9xUJE7A6T8',
      '20:15',
      '745K',
      '1 week ago'
    ),
    createVideo(
      'free4',
      'FREE IELTS Class - Speaking Part 2',
      'Long turn speaking practice with real examples.',
      'https://www.youtube.com/watch?v=iArfrxfxRCU',
      '16:50',
      '534K',
      '5 days ago'
    ),
    createVideo(
      'free5',
      'FREE IELTS Class - Band 7 Achievement',
      'How to achieve Band 7 in IELTS - complete guide.',
      'https://www.youtube.com/watch?v=Juw_Km2Y_FU',
      '25:40',
      '567K',
      '3 weeks ago'
    ),
  ],

  // Math Learning Playlist
  'PLZKbrEs8WcWYItGXTu3Q60UK00bAXMCYt': [
    createVideo(
      'math1',
      'Fun with Math - Algebra Basics',
      'Learn algebra in a fun and engaging way.',
      'https://www.youtube.com/watch?v=Juw_Km2Y_FU',
      '21:30',
      '421K',
      '2 weeks ago'
    ),
    createVideo(
      'math2',
      'Fun with Math - Geometry Problems',
      'Solve complex geometry problems with step-by-step guidance.',
      'https://www.youtube.com/watch?v=gKHWb4zzsnk',
      '19:20',
      '356K',
      '1 week ago'
    ),
    createVideo(
      'math3',
      'Fun with Math - Statistics & Probability',
      'Master statistics and probability with real-world examples.',
      'https://www.youtube.com/watch?v=Qxk8JyLMjgE',
      '23:45',
      '478K',
      '5 days ago'
    ),
  ],
};

/**
 * 📦 Fetch playlist videos (Mock)
 * Simulates an API call with a short delay
 */
export async function fetchPlaylistVideos(playlistId: string): Promise<YouTubeVideo[]> {
  await new Promise((r) => setTimeout(r, 400)); // simulate delay

  const videos = MOCK_VIDEOS_BY_PLAYLIST[playlistId];

  if (!videos || videos.length === 0) {
    console.warn(`⚠️ No mock videos found for playlist: ${playlistId}`);
    return generateDefaultVideos(playlistId);
  }

  return videos;
}

/**
 * 🧩 Generate default placeholder videos
 * Used when no playlist matches a given ID
 */
function generateDefaultVideos(playlistId: string): YouTubeVideo[] {
  return PLAYABLE_VIDEO_IDS.map((id, index) =>
    createVideo(
      `default_${index}`,
      `Default Video ${index + 1}`,
      'This is a default placeholder video.',
      `https://www.youtube.com/watch?v=${id}`,
      '10:00',
      '0',
      'Just now'
    )
  );
}
