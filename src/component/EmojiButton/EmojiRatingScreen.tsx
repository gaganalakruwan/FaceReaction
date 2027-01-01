import React, { useState } from 'react';
import { Alert, View, Text, Modal, Image, useWindowDimensions } from 'react-native';
import { useSelector } from 'react-redux';
import EmojiButton from './EmojiButton';
import { REACTION_LIST } from '../../services/reactionService';
import { SafeAreaView } from 'react-native-safe-area-context';
import { submitFeedback } from '../../services/apiService';
import { RootState } from '../../services/store/store';

const titleEn = 'How do you rate our service?';
const titleSi = 'ඔබ අපගේ සේවාව තක්සේරු කරන්නේ කෙසේද?';
const titleTa = 'எங்கள் சேவையை நீங்கள் எப்படி மதிப்பிடுகிறீர்கள்?';

interface Props {
  department?: string;
  section?: string;
  departmentId: number | null;
  sectionId: number | null;
  onReset?: () => void;
}

export default function EmojiRatingScreen({
  onReset,
}: Props) {
  const { width, height } = useWindowDimensions();
  const token = useSelector((state: RootState) => state.auth.token);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [showThankYou, setShowThankYou] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const maxEmojiWidth = (width - 120) / 5 - 16;
  const emojiSize = Math.min(300, Math.max(96, Math.min(maxEmojiWidth, height / 2.9)));
  const titleSize = emojiSize >= 200 ? 46 : emojiSize >= 120 ? 36 : 26;
  const isLargeDisplay = width >= 900;

  const handleEmojiClick = async (index: number) => {
    if (submitting || !token) {
      return;
    }

    const reaction = REACTION_LIST[index];
    setSubmitting(true);

    try {
      const rating = 6 - reaction.id;
      await submitFeedback(token, rating);
      setSelectedId(reaction.id);
      setShowThankYou(true);
      setTimeout(() => {
        setShowThankYou(false);
        setSelectedId(null);
        setSubmitting(false);
        onReset?.();
      }, 1500);
    } catch {
      setSubmitting(false);
      Alert.alert('Feedback failed', 'Please try again.');
    }
  };

  const renderEmoji = (item: typeof REACTION_LIST[0], index: number) => (
    <EmojiButton
      key={item.id}
      item={item}
      index={index}
      selected={selectedId !== null ? REACTION_LIST.findIndex(r => r.id === selectedId) : null}
      onPress={handleEmojiClick}
      disabled={submitting}
      size={emojiSize}
    />
  );

  return (
    <SafeAreaView className="flex-1 bg-black" style={{ justifyContent: 'flex-start', paddingTop: 0 }}>
      <View
        className="items-center px-4"
        style={{
          marginBottom: isLargeDisplay ? 24 : 16,
        }}
      >
        <Text
          className="font-bold text-white mt-[15px] text-center"
          style={{ fontSize: titleSize }}
        >
          {titleSi}
        </Text>
        <Text
          className="font-bold text-white mt-2 text-center"
          style={{ fontSize: titleSize - 2 }}
        >
          {titleTa}
        </Text>
        <Text
          className="font-semibold text-white mt-2 text-center"
          style={{ fontSize: titleSize }}
        >
          {titleEn}
        </Text>
      </View>

      <View className="w-full px-8">
        <View
          className="flex-row justify-center items-start"
          style={{ gap: isLargeDisplay ? 8 : 4 }}
        >
          {REACTION_LIST.map((item, i) => renderEmoji(item, i))}
        </View>
      </View>

      <Modal visible={showThankYou} transparent animationType="fade">
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#00000066' }}>
          <View style={{ width: '80%', backgroundColor: '#111', borderRadius: 25, padding: 30, alignItems: 'center' }}>
            <Image
              source={require('../../assets/company_logo.jpeg')}
              style={{ width: 140, height: 140, borderRadius: 70, marginBottom: 15, backgroundColor: '#fff' }}
              resizeMode="contain"
              resizeMethod="resize"
            />
            <Text style={{ fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: '#fff' }}>
              ස්තූතියි! | நன்றி! | Thank You!
            </Text>
            <Text style={{ fontSize: 18, color: '#fff', marginTop: 10, textAlign: 'center' }}>
              Your feedback helps us improve.
            </Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}