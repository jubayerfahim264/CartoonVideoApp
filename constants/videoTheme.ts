// Video App Theme & Colors for consistent, eye-catching UI
export const COLORS = {
  primary: '#FF6B35', // Vibrant orange for CTAs
  secondary: '#004E89', // Deep blue accent
  tertiary: '#1ACE00', // Neon green for highlights
  background: '#0A0E27', // Dark navy background
  surface: '#1A1F3A', // Elevated surface
  surfaceLight: '#252D47', // Lighter surface
  text: '#FFFFFF', // Main text
  textSecondary: '#A0A0A0', // Dimmed text
  accent: '#FF1493', // Hot pink for important UI
  success: '#00D96F', // Green success
  error: '#FF6B6B', // Muted red error
  warning: '#FFB84D', // Warm orange warning
  
  // Gradients (left to right)
  gradientStart: '#FF6B35',
  gradientEnd: '#004E89',
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.6)',
  overlayDark: 'rgba(0, 0, 0, 0.8)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const BORDER_RADIUS = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 5.46,
    elevation: 12,
  },
};

export const TYPOGRAPHY = {
  title: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 24,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
  },
};
