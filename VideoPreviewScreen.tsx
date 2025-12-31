import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Share, Alert } from 'react-native';
import { Video } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const VideoPreviewScreen = ({ route, navigation }: any) => {
  const { videoUrl, prompt } = route.params;

  const shareVideo = async () => {
    try {
      await Share.share({
        message: `Check out my AI-generated video: "${prompt}"`,
        url: videoUrl,
      });
    } catch (error) {
      Alert.alert('Error', 'Unable to share video');
    }
  };

  const downloadVideo = () => {
    Alert.alert('Download', 'Video download feature coming soon!');
  };

  const createNewVideo = () => {
    navigation.navigate('CreateVideo');
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.videoContainer}>
            <Video
              source={{ uri: videoUrl }}
              style={styles.video}
              useNativeControls
              resizeMode="cover"
              shouldPlay
            />
          </View>

          <View style={styles.content}>
            <View style={styles.successCard}>
              <LinearGradient
                colors={['rgba(139, 92, 246, 0.1)', 'rgba(236, 72, 153, 0.1)']}
                style={styles.glassCard}
              >
                <View style={styles.iconRow}>
                  <Icon name="check-circle" size={32} color="#10b981" />
                  <Text style={styles.successText}>RENDERING COMPLETE</Text>
                </View>
                <Text style={styles.prompt}>"{prompt}"</Text>
              </LinearGradient>
            </View>

            <View style={styles.actionsGrid}>
              <TouchableOpacity style={styles.actionButton} onPress={shareVideo}>
                <LinearGradient
                  colors={['#8b5cf6', '#ec4899']}
                  style={styles.primaryAction}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Icon name="share" size={20} color="white" />
                  <Text style={styles.actionText}>SHARE</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton} onPress={downloadVideo}>
                <View style={styles.secondaryAction}>
                  <Icon name="download" size={20} color="#64748b" />
                  <Text style={styles.secondaryText}>DOWNLOAD</Text>
                </View>
              </TouchableOpacity>
            </View>

            <View style={styles.optionsSection}>
              <TouchableOpacity 
                style={styles.optionCard}
                onPress={createNewVideo}
                activeOpacity={0.8}
              >
                <Icon name="add-circle-outline" size={24} color="#8b5cf6" />
                <Text style={styles.optionText}>Create New Project</Text>
                <Icon name="chevron-right" size={20} color="#64748b" />
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.optionCard}
                onPress={() => navigation.navigate('Gallery')}
                activeOpacity={0.8}
              >
                <Icon name="grid-view" size={24} color="#8b5cf6" />
                <Text style={styles.optionText}>View Gallery</Text>
                <Icon name="chevron-right" size={20} color="#64748b" />
              </TouchableOpacity>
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
  videoContainer: {
    height: 280,
    backgroundColor: '#000',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  video: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  successCard: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.2)',
  },
  glassCard: {
    padding: 20,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  successText: {
    color: '#10b981',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
    marginLeft: 12,
  },
  prompt: {
    color: '#e2e8f0',
    fontSize: 16,
    fontStyle: 'italic',
    lineHeight: 24,
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 30,
  },
  actionButton: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  primaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  secondaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  actionText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
    marginLeft: 8,
  },
  secondaryText: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
    marginLeft: 8,
  },
  optionsSection: {
    gap: 12,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.02)',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  optionText: {
    flex: 1,
    color: '#e2e8f0',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 16,
  },
});

export default VideoPreviewScreen;
