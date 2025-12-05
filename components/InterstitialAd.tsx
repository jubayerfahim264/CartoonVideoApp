import { ADS_CONFIG } from '@/constants/ads';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

let GAMInterstitialAd: any = null;

if (Platform.OS !== 'web') {
  try {
    const gma = require('react-native-google-mobile-ads');
    GAMInterstitialAd = gma.InterstitialAd;
  } catch (e) {
    console.warn('Google Mobile Ads not available:', e);
  }
}

interface InterstitialAdProps {
  onAdClosed?: () => void;
  onAdFailedToLoad?: () => void;
}

let interstitialAdRef: InterstitialAdManager | null = null;

class InterstitialAdManager {
  private loaded = false;
  private callbacks: {
    onAdClosed?: () => void;
    onAdFailedToLoad?: () => void;
  } = {};
  private adUnitId: string;
  private ad: any = null;

  constructor() {
    this.adUnitId = Platform.OS === 'ios'
      ? ADS_CONFIG.interstitialAdUnitId.ios
      : ADS_CONFIG.interstitialAdUnitId.android;
  }

  load(callbacks: { onAdClosed?: () => void; onAdFailedToLoad?: () => void }) {
    this.callbacks = callbacks;
    console.log('InterstitialAd: Loading ad', {
      platform: Platform.OS,
      unitId: this.adUnitId,
      testMode: ADS_CONFIG.testMode,
    });

    if (ADS_CONFIG.testMode || Platform.OS === 'web') {
      // In test mode or on web, simulate loading
      setTimeout(() => {
        this.loaded = true;
        console.log('InterstitialAd: Test/fallback ad loaded successfully');
      }, 500);
    } else if (GAMInterstitialAd) {
      // Load actual ad
      this.ad = GAMInterstitialAd.createForAdRequest(this.adUnitId, {
        requestNonPersonalizedAdsOnly: false,
      });

      this.ad.onAdEvent((type: string) => {
        if (type === 'adLoaded') {
          this.loaded = true;
          console.log('InterstitialAd: Ad loaded successfully');
        } else if (type === 'adFailedToLoad') {
          console.log('InterstitialAd: Ad failed to load');
          this.callbacks.onAdFailedToLoad?.();
        } else if (type === 'adClosed') {
          this.triggerClosed();
        }
      });

      this.ad.load().catch((error: any) => {
        console.log('InterstitialAd: Load error', error);
        this.callbacks.onAdFailedToLoad?.();
      });
    } else {
      // Fallback when Google Mobile Ads unavailable
      setTimeout(() => {
        this.loaded = true;
        console.log('InterstitialAd: Fallback ad loaded');
      }, 500);
    }
  }

  show() {
    if (!this.loaded) {
      console.log('InterstitialAd: Ad not loaded yet');
      this.callbacks.onAdFailedToLoad?.();
      return false;
    }
    console.log('InterstitialAd: Showing ad');
    if (this.ad && Platform.OS !== 'web' && !ADS_CONFIG.testMode) {
      this.ad.show().catch((error: any) => {
        console.log('InterstitialAd: Show error', error);
        this.callbacks.onAdFailedToLoad?.();
      });
    }
    return true;
  }

  isLoaded() {
    return this.loaded;
  }

  reset() {
    this.loaded = false;
  }

  triggerClosed() {
    console.log('InterstitialAd: Ad closed');
    this.callbacks.onAdClosed?.();
    this.reset();
  }
}

export function useInterstitialAd({ onAdClosed, onAdFailedToLoad }: InterstitialAdProps = {}) {
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!interstitialAdRef) {
      interstitialAdRef = new InterstitialAdManager();
    }

    interstitialAdRef.load({
      onAdClosed: () => {
        setShowModal(false);
        onAdClosed?.();
      },
      onAdFailedToLoad,
    });
  }, [onAdClosed, onAdFailedToLoad]);

  const show = useCallback(() => {
    if (!ADS_CONFIG.enabled) {
      onAdClosed?.();
      return;
    }

    if (ADS_CONFIG.testMode) {
      // In test mode, show modal
      setShowModal(true);
    } else if (interstitialAdRef && interstitialAdRef.isLoaded()) {
      const shown = interstitialAdRef.show();
      if (shown && !ADS_CONFIG.testMode) {
        // Real ad will trigger close callback via ad event
      }
    } else {
      console.log('InterstitialAd: Not ready, loading...');
      setIsLoading(true);
      onAdFailedToLoad?.();
    }
  }, [onAdClosed, onAdFailedToLoad]);

  const handleClose = useCallback(() => {
    interstitialAdRef?.triggerClosed();
  }, []);

  const AdModal = useCallback(() => {
    if (!showModal) return null;

    return (
      <Modal
        visible={showModal}
        animationType="fade"
        transparent={false}
        onRequestClose={handleClose}
      >
        <View style={styles.modalContainer}>
          {ADS_CONFIG.testMode ? (
            <View style={styles.adContent}>
              <View style={styles.adPlaceholder}>
                <Text style={styles.adTitle}>AdMob Interstitial Ad</Text>
                <Text style={styles.adSubtitle}>
                  {Platform.OS === 'ios' ? 'iOS' : 'Android'} • Unit: {ADS_CONFIG.interstitialAdUnitId.android}
                </Text>
                <Text style={styles.adDescription}>
                  This is a placeholder for an interstitial ad.{'\n'}
                  In production, a real ad would appear here.
                </Text>
              </View>
              <Pressable
                style={({ pressed }) => [
                  styles.closeButton,
                  pressed && styles.closeButtonPressed,
                ]}
                onPress={handleClose}
              >
                <Text style={styles.closeButtonText}>Close Ad</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#fff" />
              <Text style={styles.loadingText}>Loading ad...</Text>
            </View>
          )}
        </View>
      </Modal>
    );
  }, [showModal, handleClose]);

  return {
    show,
    isLoading,
    AdModal,
  };
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  adContent: {
    width: '100%',
    height: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  adPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  adTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: '#fff',
    marginBottom: 8,
  },
  adSubtitle: {
    fontSize: 14,
    color: '#999',
    marginBottom: 24,
  },
  adDescription: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
    lineHeight: 24,
  },
  closeButton: {
    backgroundColor: '#4d8bff',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 12,
    minWidth: 200,
    alignItems: 'center',
  },
  closeButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.96 }],
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: '#fff',
  },
  loadingContainer: {
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    fontSize: 14,
    color: '#999',
  },
});
