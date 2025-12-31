import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const STEPS = [
  { message: 'Analyzing prompt...', duration: 2000, icon: 'psychology' },
  { message: 'Planning cinematic scenes...', duration: 3000, icon: 'movie_edit' },
  { message: 'Generating visual assets...', duration: 5000, icon: 'brush' },
  { message: 'Rendering animations...', duration: 4000, icon: 'motion_photos_on' },
  { message: 'Mastering audio score...', duration: 2000, icon: 'music_note' },
];

const VideoProgressScreen = ({ route, navigation }: any) => {
  const { prompt, style } = route.params;
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    let currentStep = 0;
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => navigation.navigate('VideoPreview', { videoUrl: 'https://bit.ly/3uE0u1d', prompt }), 1000);
          return 100;
        }
        return prev + 0.5;
      });
    }, 100);

    const stepInterval = setInterval(() => {
      setStepIndex(prev => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 3000);

    return () => {
      clearInterval(interval);
      clearInterval(stepInterval);
    };
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <View style={styles.content}>
          <View style={styles.circleContainer}>
             <LinearGradient
                colors={['#8b5cf6', '#ec4899']}
                style={styles.outerCircle}
              >
                <View style={styles.innerCircle}>
                  <Icon name={STEPS[stepIndex].icon} size={48} color="white" />
                </View>
             </LinearGradient>
          </View>

          <Text style={styles.title}>PHOENIX is creating...</Text>
          <Text style={styles.subtitle}>{STEPS[stepIndex].message}</Text>

          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <LinearGradient
                colors={['#8b5cf6', '#ec4899']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.progressFill, { width: `${progress}%` }]}
              />
            </View>
            <Text style={styles.progressLabel}>{Math.round(progress)}% COMPLETE</Text>
          </View>

          <View style={styles.statsCard}>
             <View style={styles.statLine}>
                <Text style={styles.statLabel}>STYLE:</Text>
                <Text style={styles.statValue}>{style?.toUpperCase()}</Text>
             </View>
             <View style={styles.statLine}>
                <Text style={styles.statLabel}>ENGINE:</Text>
                <Text style={styles.statValue}>PHOENIX-V1-ULTRA</Text>
             </View>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  circleContainer: {
    marginBottom: 40,
  },
  outerCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    padding: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCircle: {
    width: 114,
    height: 114,
    borderRadius: 57,
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    letterSpacing: 1,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    marginBottom: 50,
  },
  progressContainer: {
    width: '100%',
    marginBottom: 40,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
  },
  progressLabel: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    textAlign: 'center',
  },
  statsCard: {
    backgroundColor: 'rgba(255,255,255,0.02)',
    padding: 20,
    borderRadius: 20,
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  statLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  statLabel: {
    color: '#64748b',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  statValue: {
    color: '#e2e8f0',
    fontSize: 10,
    fontWeight: '700',
  },
});

export default VideoProgressScreen;
