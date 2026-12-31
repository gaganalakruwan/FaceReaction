import React from 'react';
import {
  View, Text,
  StatusBar, Image,
} from 'react-native';
import EmojiRatingScreen from '../../component/EmojiButton/EmojiRatingScreen';

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      <View className="items-center" style={{ paddingTop: 30 }}>
        <Image
          source={require('../../assets/company_logo.jpeg')}
          style={{ width: 96, height: 96, borderRadius: 48 }}
          resizeMode="cover"
        />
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