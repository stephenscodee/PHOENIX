import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const STYLES = [
  { id: 'cinematic', label: 'Cinematic', icon: 'movie_filter', color: '#8b5cf6' },
  { id: 'cyberpunk', label: 'Cyberpunk', icon: 'settings_input_component', color: '#ec4899' },
  { id: 'anime', label: 'Anime', icon: 'brush', color: '#f59e0b' },
  { id: '3d_render', label: '3D Render', icon: 'view_in_ar', color: '#10b981' },
];

const CreateVideoScreen = ({ navigation }: any) => {
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('cinematic');

  const generateVideo = () => {
    if (!prompt.trim()) {
      Alert.alert('Incomplete', 'Please describe your video idea first.');
      return;
    }

    navigation.navigate('VideoProgress', {
      prompt,
      style: selectedStyle,
      duration: 30,
    });
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={styles.title}>Project Setup</Text>
            <Text style={styles.subtitle}>Define the mission for the AI Director.</Text>
          </View>

          <View style={styles.content}>
            <View style={styles.inputCard}>
              <Text style={styles.label}>NARRATIVE PROMPT</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Ex: A futuristic city floating in the clouds during a golden sunset..."
                placeholderTextColor="#64748b"
                value={prompt}
                onChangeText={setPrompt}
                multiline
                numberOfLines={5}
              />
            </View>

            <View style={styles.styleSection}>
              <Text style={styles.label}>VISUAL STYLE</Text>
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.styleGrid}
              >
                {STYLES.map((style) => (
                  <TouchableOpacity
                    key={style.id}
                    style={[
                      styles.styleCard,
                      selectedStyle === style.id && { borderColor: style.color, backgroundColor: 'rgba(255,255,255,0.05)' }
                    ]}
                    onPress={() => setSelectedStyle(style.id)}
                  >
                    <Icon 
                      name={style.icon} 
                      size={32} 
                      color={selectedStyle === style.id ? style.color : '#64748b'} 
                    />
                    <Text style={[
                      styles.styleLabel,
                      selectedStyle === style.id && { color: 'white' }
                    ]}>
                      {style.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <TouchableOpacity 
              style={styles.mainActionButton}
              onPress={generateVideo}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#8b5cf6', '#ec4899']}
                style={styles.actionGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Icon name="auto_awesome" size={24} color="white" />
                <Text style={styles.actionText}>INITIATE RENDERING</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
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
    padding: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    marginTop: 8,
  },
  content: {
    paddingHorizontal: 24,
  },
  inputCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    marginBottom: 30,
  },
  label: {
    fontSize: 12,
    fontWeight: '800',
    color: '#64748b',
    letterSpacing: 2,
    marginBottom: 16,
  },
  textInput: {
    color: 'white',
    fontSize: 18,
    textAlignVertical: 'top',
    minHeight: 120,
  },
  styleSection: {
    marginBottom: 40,
  },
  styleGrid: {
    paddingRight: 20,
  },
  styleCard: {
    width: 110,
    height: 110,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderWidth: 2,
    borderColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  styleLabel: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
  },
  mainActionButton: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  actionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  actionText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
    marginLeft: 12,
  },
});

export default CreateVideoScreen;
