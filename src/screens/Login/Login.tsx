import React, { useState } from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  StatusBar,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { setAuth } from '../../services/store/authSlice';
import { login } from '../../services/apiService';
import InputField from '../../component/ui/InputField';
import Button from '../../component/ui/Button';
import Card from '../../component/ui/Card';

export default function Login() {
  const dispatch = useDispatch();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({});

  const validate = () => {
    const newErrors: { username?: string; password?: string } = {};

    if (!username.trim()) {
      newErrors.username = 'Username is required';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      const response = await login(username.trim(), password);
      dispatch(setAuth(response));
    } catch {
      Alert.alert('Login failed', 'Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-black"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="items-center mb-6">
          <Image
            source={require('../../assets/company_logo.jpeg')}
            className="w-32 h-32 rounded-[70px] mb-4"
            resizeMode="cover"
          />
          <Text className="text-[26px] font-extrabold text-white">
            Welcome Back
          </Text>
          <Text className="text-[14px] text-[#9ca3af] mt-1">
            Sign in to continue
          </Text>
        </View>

        <Card
          padding={20}
          radius={20}
          style={{ backgroundColor: '#161616', borderWidth: 1, borderColor: '#333' }}
        >
          <InputField
            label="Username"
            placeholder="Enter your username"
            value={username}
            onChangeText={(text) => {
              setUsername(text);
              if (errors.username) {
                setErrors((prev) => ({ ...prev, username: undefined }));
              }
            }}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
            error={errors.username}
            dark
          />

          <InputField
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) {
                setErrors((prev) => ({ ...prev, password: undefined }));
              }
            }}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            returnKeyType="done"
            onSubmitEditing={handleLogin}
            error={errors.password}
            dark
            rightLabel={
              <TouchableOpacity onPress={() => setShowPassword((prev) => !prev)}>
                <Text className="text-[13px] font-bold text-[#4CAF50]">
                  {showPassword ? 'Hide' : 'Show'}
                </Text>
              </TouchableOpacity>
            }
          />

          <View className="mt-2">
            <Button
              label="Login"
              onPress={handleLogin}
              loading={loading}
              size="lg"
            />
          </View>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
