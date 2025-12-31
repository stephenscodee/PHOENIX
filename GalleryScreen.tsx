import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const GalleryScreen = ({ navigation }: any) => {
  // Mock data for user videos
  const videos = [
    {
      id: '1',
      thumbnail: 'https://picsum.photos/seed/video1/300/200.jpg',
      title: 'Sunset Beach',
      prompt: 'A beautiful sunset at the beach',
      duration: '30s',
      created: '2 hours ago',
    },
    {
      id: '2',
      thumbnail: 'https://picsum.photos/seed/video2/300/200.jpg',
      title: 'City Lights',
      prompt: 'Night city with glowing lights',
      duration: '45s',
      created: '1 day ago',
    },
    {
      id: '3',
      thumbnail: 'https://picsum.photos/seed/video3/300/200.jpg',
      title: 'Mountain Adventure',
      prompt: 'Hiking in the mountains',
      duration: '60s',
      created: '3 days ago',
    },
  ];

  const renderVideoItem = ({ item }: any) => (
    <TouchableOpacity 
      style={styles.videoItem}
      onPress={() => navigation.navigate('VideoPreview', {
        videoUrl: 'https://example.com/video.mp4',
        prompt: item.prompt,
      })}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
      <View style={styles.videoInfo}>
        <Text style={styles.videoTitle}>{item.title}</Text>
        <Text style={styles.videoPrompt} numberOfLines={2}>{item.prompt}</Text>
        <View style={styles.videoMeta}>
          <View style={styles.durationBadge}>
            <Icon name="schedule" size={12} color="#8b5cf6" />
            <Text style={styles.durationText}>{item.duration}</Text>
          </View>
          <Text style={styles.metaText}>{item.created}</Text>
        </View>
      </View>
      <View style={styles.playButton}>
        <LinearGradient
          colors={['#8b5cf6', '#ec4899']}
          style={styles.playGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Icon name="play-arrow" size={20} color="white" />
        </LinearGradient>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <View style={styles.header}>
          <Text style={styles.title}>Video Gallery</Text>
          <TouchableOpacity 
            style={styles.createButton}
            onPress={() => navigation.navigate('CreateVideo')}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#8b5cf6', '#ec4899']}
              style={styles.createGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Icon name="add" size={20} color="white" />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {videos.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
              <Icon name="movie-filter" size={48} color="#64748b" />
            </View>
            <Text style={styles.emptyTitle}>No Creations Yet</Text>
            <Text style={styles.emptySubtitle}>Start your first AI video project</Text>
            <TouchableOpacity 
              style={styles.emptyButton}
              onPress={() => navigation.navigate('CreateVideo')}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#8b5cf6', '#ec4899']}
                style={styles.emptyGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.emptyButtonText}>CREATE FIRST VIDEO</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={videos}
            renderItem={renderVideoItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.videoList}
            showsVerticalScrollIndicator={false}
          />
        )}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingTop: 80,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#f8fafc',
    letterSpacing: 2,
  },
  createButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  createGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoList: {
    padding: 24,
    gap: 16,
  },
  videoItem: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
  },
  thumbnail: {
    width: 100,
    height: 75,
    borderRadius: 12,
    marginRight: 16,
  },
  videoInfo: {
    flex: 1,
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#f8fafc',
    marginBottom: 6,
  },
  videoPrompt: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 12,
    lineHeight: 20,
  },
  videoMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  durationText: {
    color: '#8b5cf6',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#64748b',
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  playGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.02)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#f8fafc',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 32,
  },
  emptyButton: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  emptyGradient: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    alignItems: 'center',
  },
  emptyButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
  },
});

export default GalleryScreen;
