import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HomeScreen from './src/screens/HomeScreen';
import CreateVideoScreen from './src/screens/CreateVideoScreen';
import VideoProgressScreen from './src/screens/VideoProgressScreen';
import VideoPreviewScreen from './src/screens/VideoPreviewScreen';
import GalleryScreen from './src/screens/GalleryScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen 
            name="Home" 
            component={HomeScreen}
            options={{ title: 'PHOENIX' }}
          />
          <Stack.Screen 
            name="CreateVideo" 
            component={CreateVideoScreen}
            options={{ title: 'Create Video' }}
          />
          <Stack.Screen 
            name="VideoProgress" 
            component={VideoProgressScreen}
            options={{ title: 'Generating Video' }}
          />
          <Stack.Screen 
            name="VideoPreview" 
            component={VideoPreviewScreen}
            options={{ title: 'Preview' }}
          />
          <Stack.Screen 
            name="Gallery" 
            component={GalleryScreen}
            options={{ title: 'My Videos' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
