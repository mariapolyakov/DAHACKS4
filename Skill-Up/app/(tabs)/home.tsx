// app/(tabs)/home.tsx
import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Home() {
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);

  // 点击头像显示/隐藏菜单
  const toggleMenu = () => setMenuVisible(prev => !prev);

  // 登出逻辑
  const handleLogout = async () => {
    await AsyncStorage.removeItem('userRegistered'); // 清除登录状态
    router.replace('/login'); // 跳回登录页面
  };

  // 去 Profile 页面
  const goToProfile = () => {
    setMenuVisible(false);
    router.push('/profile'); // 假设你有 profile 页面
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Page</Text>

      {/* 用户头像 */}
      <View style={styles.avatarContainer}>
        <TouchableOpacity onPress={toggleMenu}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/100' }} // 临时头像
            style={styles.avatar}
          />
        </TouchableOpacity>

        {/* 弹出菜单 */}
        {menuVisible && (
          <View style={styles.menu}>
            <TouchableOpacity style={styles.menuItem} onPress={goToProfile}>
              <Text style={styles.menuText}>Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
              <Text style={styles.menuText}>Logout</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white', padding: 20 },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 20 },
  avatarContainer: { position: 'absolute', top: 40, right: 20, alignItems: 'flex-end' },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  menu: {
    marginTop: 10,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  menuItem: { padding: 10 },
  menuText: { fontSize: 16 },
});
