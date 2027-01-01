import React from 'react';
import {
  View, Text,
  StatusBar, TouchableOpacity, Alert,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { clearAuth } from '../../services/store/authSlice';
import EmojiRatingScreen from '../../component/EmojiButton/EmojiRatingScreen';

export default function HomeScreen() {
  const dispatch = useDispatch();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => dispatch(clearAuth()),
        },
      ],
    );
  };

  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      <View className="absolute right-4 top-12 z-10">
        <TouchableOpacity
          className="rounded-lg border border-[#444] bg-[#161616] px-3 py-2"
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <Text className="text-[13px] font-bold text-white">Logout</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-1">
        <EmojiRatingScreen departmentId={null} sectionId={null} />
      </View>

      <View className="items-center bg-black py-[9px] border-t border-[#333]">
        <Text className="mt-1" style={{ color: '#9ca3af', fontSize: 6 }}>
          Powered by eRav Technologies (Pvt) Ltd | Contact Us: +94 71 6578718
        </Text>
      </View>
    </View>
  );
}