import { ADS_CONFIG } from '@/constants/ads';
import React, { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

let BannerAdSize: any = {};
let GAMBannerAd: any = null;

if (Platform.OS !== 'web') {
  try {
    const gma = require('react-native-google-mobile-ads');
    BannerAdSize = gma.BannerAdSize;
    GAMBannerAd = gma.BannerAd;
  } catch (e) {
    console.warn('Google Mobile Ads not available:', e);
  }
}

interface BannerAdProps {
  size?: 'standard' | 'large' | 'medium';
}

export function BannerAd({ size = 'standard' }: BannerAdProps) {
  const [adLoaded, setAdLoaded] = useState(false);
  const [adError, setAdError] = useState<string | null>(null);

  useEffect(() => {
    if (ADS_CONFIG.enabled) {
      console.log('BannerAd: Initializing with AdMob', {
        size,
        platform: Platform.OS,
        unitId: ADS_CONFIG.bannerAdUnitId.android,
        testMode: ADS_CONFIG.testMode,
      });
    }
  }, [size]);

  if (!ADS_CONFIG.enabled) {
    return null;
  }

  const getBannerSize = (): any => {
    switch (size) {
      case 'large':
        return BannerAdSize.LARGE_BANNER;
      case 'medium':
        return BannerAdSize.ADAPTIVE_BANNER;
      default:
        return BannerAdSize.BANNER;
    }
  };

  const unitId = Platform.OS === 'ios'
    ? ADS_CONFIG.bannerAdUnitId.ios
    : ADS_CONFIG.bannerAdUnitId.android;

  return (
    <View style={styles.container}>
      {ADS_CONFIG.testMode || Platform.OS === 'web' ? (
        <View style={[styles.placeholderAd, { height: size === 'large' ? 100 : size === 'medium' ? 60 : 50 }]}>
          <Text style={styles.placeholderText}>
            {Platform.OS === 'web' ? 'Ads not available on web' : `AdMob Banner Ad (${size})`}
          </Text>
          <Text style={styles.placeholderSubtext}>
            {Platform.OS === 'ios' ? 'iOS' : Platform.OS === 'web' ? 'Web' : 'Android'} • Unit: {unitId}
          </Text>
        </View>
      ) : GAMBannerAd ? (
        <GAMBannerAd
          unitId={unitId}
          size={getBannerSize()}
          onAdLoaded={() => {
            console.log('BannerAd: Ad loaded successfully');
            setAdLoaded(true);
          }}
          onAdFailedToLoad={(error: any) => {
            console.log('BannerAd: Ad failed to load', error);
            setAdError(error?.message || 'Unknown error');
          }}
        />
      ) : (
        <View style={[styles.placeholderAd, { height: size === 'large' ? 100 : size === 'medium' ? 60 : 50 }]}>
          <Text style={styles.placeholderText}>Google Mobile Ads unavailable</Text>
          <Text style={styles.placeholderSubtext}>Unit: {unitId}</Text>
        </View>
      )}
      {adError && !ADS_CONFIG.testMode && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Ad failed to load</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  placeholderAd: {
    width: '100%',
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  placeholderText: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: '#999',
    marginBottom: 4,
  },
  placeholderSubtext: {
    fontSize: 11,
    color: '#666',
  },
  errorContainer: {
    width: '100%',
    height: 50,
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ff6b6b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: 12,
    color: '#ff6b6b',
    fontWeight: '500' as const,
  },
});
