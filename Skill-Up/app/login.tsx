// app/login.tsx
import { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppColors = {
  text: '#333333',
  primary: '#1E90FF',
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistered, setIsRegistered] = useState<boolean | null>(null); // null 表示加载中
  const router = useRouter();

  // 检查用户是否注册
  useEffect(() => {
    const checkRegistered = async () => {
      const value = await AsyncStorage.getItem('userRegistered');
      setIsRegistered(value === 'true');
    };
    checkRegistered();
  }, []);

  // 登录按钮点击
  const handleLogin = async () => {
    // 这里可以加你的登录验证逻辑
    // 登录成功后跳转到 home page (tabs)
    await AsyncStorage.setItem('userRegistered', 'true'); // 保存登录状态
    router.push('/(tabs)'); // push 而不是 replace，保证返回键可回到 Login
  };

  // 跳转注册页面
  const goToRegister = () => {
    router.push('/create account'); // 路径和文件名一致
  };

  // 页面加载前等待注册状态
  if (isRegistered === null) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>

      {isRegistered === false && (
        <View style={{ marginTop: 20, alignItems: 'center' }}>
          <Text style={{ marginBottom: 10 }}>{"Don't have an account?"}</Text>
          <TouchableOpacity onPress={goToRegister}>
            <Text style={{ color: AppColors.primary, fontWeight: '600' }}>
              Click here to register
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: 'white' },
  title: { fontSize: 32, fontWeight: '600', marginBottom: 40, textAlign: 'center', color: AppColors.text },
  input: {
    width: '100%',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
    color: AppColors.text,
    backgroundColor: 'white',
  },
  button: {
    backgroundColor: 'black',
    padding: 16,
    borderRadius: 8,
    marginTop: 10,
    shadowColor: AppColors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  buttonText: { color: 'white', textAlign: 'center', fontSize: 18, fontWeight: '700' },
});
