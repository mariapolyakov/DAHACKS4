// app/layout.tsx
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack>
        {/* 登录页 */}
        <Stack.Screen name="login" options={{ headerShown: false }} />
        {/* 注册页 */}
        <Stack.Screen name="create-account" options={{ headerShown: false }} />
        {/* Tabs 主页面 */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* 模态页 */}
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="dark" />
    </ThemeProvider>
  );
}

