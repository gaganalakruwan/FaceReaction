import React from 'react';
import {
  View, Text,
  StatusBar,
} from 'react-native';
import EmojiRatingScreen from '../../component/EmojiButton/EmojiRatingScreen';

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      <View className="flex-1">
        <EmojiRatingScreen departmentId={null} sectionId={null} />
      </View>

      <View className="items-center bg-black py-[12px] border-t border-[#333]">
        <Text className="text-xs font-semibold text-white">
          Powered by eRav Technologies (Pvt) Ltd
        </Text>
        <Text className="text-xs text-white mt-1">
          Contact Us: +94 71 6578718
        </Text>
      </View>
    </View>
  );
}