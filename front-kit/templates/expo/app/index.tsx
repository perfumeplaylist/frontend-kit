import { View, Text, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Image } from 'expo-image';
import { useStore, useForm } from '@my-kit/utils';

export default function HomeScreen() {
  // Placeholder: useStore and useForm from @my-kit/utils
  // const store = useStore();
  // const form = useForm();

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center p-6">
        <Text className="text-3xl font-bold text-gray-900 mb-4">
          Welcome to Expo
        </Text>
        <Text className="text-lg text-gray-600 text-center mb-8">
          React Native app with Expo Router and NativeWind
        </Text>

        <View className="w-full max-w-md space-y-4">
          <View className="bg-blue-50 p-4 rounded-lg">
            <Text className="text-blue-900 font-semibold">
              Stack Included:
            </Text>
            <Text className="text-blue-700 mt-2">
              • Expo Router (File-based routing){'\n'}
              • NativeWind (Tailwind CSS){'\n'}
              • Zustand (State management){'\n'}
              • React Hook Form + Zod{'\n'}
              • Reanimated & Gesture Handler{'\n'}
              • Flash List & Expo Image{'\n'}
              • WebView & Secure Store
            </Text>
          </View>
        </View>
      </View>
      <StatusBar style="auto" />
    </ScrollView>
  );
}
