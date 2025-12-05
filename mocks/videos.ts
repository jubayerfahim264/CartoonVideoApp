export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  url: string | number;
}

export const videos: Video[] = [
  {
    id: '1',
    title: 'Big Buck Bunny',
    description: 'Big Buck Bunny tells the story of a giant rabbit with a heart bigger than himself.',
    thumbnail: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=800&q=80',
    duration: '09:56',
    url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  },
  {
    id: '2',
    title: 'Elephant Dream',
    description: 'A fantasy adventure about the aging Proog and the younger Emo.',
    thumbnail: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80',
    duration: '10:53',
    url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  },
  {
    id: '3',
    title: 'For Bigger Blazes',
    description: 'Experience the thrill and excitement of fire in a whole new way.',
    thumbnail: 'https://images.unsplash.com/photo-1525923838299-2312b60f6d69?w=800&q=80',
    duration: '00:15',
    url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  },
  {
    id: '4',
    title: 'For Bigger Escape',
    description: 'Explore the beauty of nature through stunning landscapes.',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    duration: '00:15',
    url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  },
  {
    id: '5',
    title: 'For Bigger Fun',
    description: 'Get ready for an adventure that will make you smile.',
    thumbnail: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80',
    duration: '00:15',
    url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  },
  {
    id: '6',
    title: 'For Bigger Joyrides',
    description: 'Feel the rush of adrenaline as you explore new horizons.',
    thumbnail: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
    duration: '00:15',
    url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
  },
  {
    id: '7',
    title: 'For Bigger Meltdowns',
    description: 'Witness the power of nature in its most dramatic form.',
    thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    duration: '00:15',
    url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
  },
  {
    id: '8',
    title: 'Sintel',
    description: 'A lonely young woman searches for her pet through an enchanted forest.',
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80',
    duration: '14:48',
    url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  },
];
