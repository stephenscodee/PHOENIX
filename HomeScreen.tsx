import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const HomeScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0f172a', '#1e293b']}
        style={styles.gradient}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={styles.title}>PHOENIX</Text>
            <View style={styles.taglineBorder}>
              <Text style={styles.subtitle}>AI VIDEO DIRECTOR</Text>
            </View>
          </View>

          <View style={styles.content}>
            <TouchableOpacity 
              style={styles.heroCard}
              onPress={() => navigation.navigate('CreateVideo')}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
                style={styles.glassCard}
              >
                <View style={styles.cardHeader}>
                  <Icon name="auto-awesome" size={32} color="#8b5cf6" />
                  <Text style={styles.cardTitle}>Start a New Creation</Text>
                </View>
                <Text style={styles.cardInfo}>Transform your thoughts into cinematic reality with PHOENIX AI.</Text>
                
                <LinearGradient
                  colors={['#8b5cf6', '#ec4899']}
                  style={styles.generateButton}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.generateButtonText}>CREATE PROJECT</Text>
                </LinearGradient>
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Masterpieces</Text>
              <TouchableOpacity 
                style={styles.galleryButton}
                onPress={() => navigation.navigate('Gallery')}
              >
                <LinearGradient
                   colors={['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.02)']}
                   style={styles.secondaryGlass}
                >
                  <Icon name="grid-view" size={24} color="#64748b" />
                  <Text style={styles.galleryText}>Open Video Gallery</Text>
                  <Icon name="chevron-right" size={24} color="#64748b" />
                </LinearGradient>
              </TouchableOpacity>
            </View>

            <View style={styles.featuresGrid}>
              <View style={styles.featureItem}>
                <View style={styles.featureIconContainer}>
                  <Icon name="movie-filter" size={24} color="#f59e0b" />
                </View>
                <Text style={styles.featureLabel}>Scene Planning</Text>
              </View>
              <View style={styles.featureItem}>
                <View style={styles.featureIconContainer}>
                  <Icon name="brush" size={24} color="#10b981" />
                </View>
                <Text style={styles.featureLabel}>Art Direction</Text>
              </View>
              <View style={styles.featureItem}>
                <View style={styles.featureIconContainer}>
                  <Icon name="music-note" size={24} color="#3b82f6" />
                </View>
                <Text style={styles.featureLabel}>Scoring</Text>
              </View>
            </View>
          </View>
        </ScrollView>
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
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    paddingTop: 80,
    paddingBottom: 50,
  },
  title: {
    fontSize: 48,
    fontWeight: '900',
    color: '#f8fafc',
    letterSpacing: 4,
    textShadowColor: 'rgba(139, 92, 246, 0.5)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 10,
  },
  taglineBorder: {
    marginTop: 10,
    paddingHorizontal: 15,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  subtitle: {
    fontSize: 12,
    color: '#94a3b8',
    letterSpacing: 2,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: 20,
  },
  heroCard: {
    marginBottom: 30,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  glassCard: {
    padding: 24,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 12,
  },
  cardInfo: {
    fontSize: 16,
    color: '#94a3b8',
    lineHeight: 24,
    marginBottom: 24,
  },
  generateButton: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 5,
  },
  generateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#e2e8f0',
    marginBottom: 15,
  },
  galleryButton: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  secondaryGlass: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  galleryText: {
    flex: 1,
    color: '#94a3b8',
    fontSize: 16,
    marginLeft: 12,
  },
  featuresGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  featureItem: {
    alignItems: 'center',
    width: '30%',
  },
  featureIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureLabel: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '600',
  },
});

export default HomeScreen;
