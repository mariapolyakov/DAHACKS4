// app/profile.tsx
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Profile() {
  const router = useRouter();

  // 返回主页
  const goBackHome = () => {
    router.push('/(tabs)'); // 返回 Tabs 容器
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile Page</Text>

      <Text style={styles.text}>This is your profile.</Text>

      <TouchableOpacity style={styles.button} onPress={goBackHome}>
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', padding: 20 },
  title: { fontSize: 28, fontWeight: '600', marginBottom: 20 },
  text: { fontSize: 18, marginBottom: 40 },
  button: { backgroundColor: 'black', padding: 15, borderRadius: 8 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: '600' },
});
