import React from 'react';
import {
  View, Text, TouchableOpacity,
  Platform, StatusBar, Image,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { clearAuth } from '../../services/store/authSlice';
import { RootState, AppDispatch } from '../../services/store/store';
import EmojiRatingScreen from '../../component/EmojiButton/EmojiRatingScreen';
import companyLogo from '../../assets/company_logo.jpeg';

interface HomeScreenProps { navigation: any }

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { user, company } = useSelector((s: RootState) => s.auth);

  const handleLogout = () => {
    dispatch(clearAuth());
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View
        className="flex-row items-center px-[14px] pb-[10px] bg-white border-b border-[#F0F0F5] z-10"
        style={{
          paddingTop: Platform.OS === 'ios' ? 54 : 14,
          elevation: 2,
        }}
      >
        <View className="flex-row items-center" style={{ gap: 10, maxWidth: '55%' }}>
          <View
            className="items-center justify-center overflow-hidden"
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: '#F0F0F5',
              borderWidth: 1,
              borderColor: '#E5E5EA',
            }}
          >
            <Image
              source={companyLogo}
              style={{ width: 40, height: 40, borderRadius: 20 }}
              resizeMode="contain"
            />
          </View>
          <Text
            className="text-[15px] font-bold text-[#1A1A2E] shrink"
            numberOfLines={1}
          >
            {company?.name ?? ''}
          </Text>
        </View>

        <View className="flex-1" />

        <View className="flex-row items-center" style={{ gap: 6 }}>
          <Icon name="account-circle" size={18} color="#8E8E93" />
          <Text className="text-sm text-[#8E8E93] font-semibold">
            {user?.username ?? 'Admin'}
          </Text>
        </View>

        <TouchableOpacity
          className="items-center justify-center ml-2"
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            backgroundColor: '#FF3B3010',
          }}
          onPress={handleLogout}
        >
          <Icon name="logout" size={18} color="#FF3B30" />
        </TouchableOpacity>
      </View>

      <View className="flex-1">
        <EmojiRatingScreen departmentId={null} sectionId={null} />
      </View>
    </View>
  );
}