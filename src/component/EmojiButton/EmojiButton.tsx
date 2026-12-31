import React, { useRef, useEffect, useCallback } from 'react';
import { Animated, Text, TouchableOpacity, View, Platform } from 'react-native';

interface EmojiButtonProps {
  item: {
    id: number;
    type: string;
    emoji: string;
    sinhala: string;
    tamil: string;
    color: string;
    bg: string;
  };
  index: number;
  selected: number | null;
  onPress: (index: number) => void;
  disabled?: boolean;
  size?: number;
}

const springConfig = { useNativeDriver: true, speed: 20, bounciness: 8 };

export default function EmojiButton({
  item,
  index,
  selected,
  onPress,
  disabled = false,
  size = 80,
}: EmojiButtonProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const jumpAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const isSelected = selected === index;
  const hasSelection = selected !== null;
  const isDimmed = hasSelection && !isSelected;
  const isLargeSize = size >= 180;

  const resetAnimations = useCallback(() => {
    Animated.parallel([
      Animated.spring(jumpAnim, { toValue: 0, ...springConfig }),
      Animated.spring(scaleAnim, { toValue: 1, ...springConfig }),
      Animated.spring(rotateAnim, { toValue: 0, ...springConfig }),
    ]).start();
  }, [jumpAnim, rotateAnim, scaleAnim]);

  const handlePress = () => {
    if (disabled) return;

    if (!isSelected) {
      Animated.sequence([
        Animated.spring(scaleAnim, { toValue: 0.8, useNativeDriver: true, speed: 50, bounciness: 0 }),
        Animated.parallel([
          Animated.spring(jumpAnim, { toValue: -60, useNativeDriver: true, speed: 30, bounciness: 10 }),
          Animated.spring(scaleAnim, { toValue: 1.4, useNativeDriver: true, speed: 30, bounciness: 10 }),
          Animated.timing(rotateAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.spring(jumpAnim, { toValue: -15, useNativeDriver: true, speed: 15, bounciness: 15 }),
          Animated.spring(scaleAnim, { toValue: 1.2, useNativeDriver: true, speed: 15, bounciness: 15 }),
        ]),
      ]).start();
    }
    onPress(index);
  };

  useEffect(() => {
    if (!isSelected) resetAnimations();

    Animated.timing(opacityAnim, {
      toValue: isDimmed ? 0.35 : 1,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [selected, isSelected, isDimmed, opacityAnim, resetAnimations]);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '15deg'],
  });

  return (
    <Animated.View
      className="items-center"
      style={{
        width: size + 10,
        marginHorizontal: isLargeSize ? 6 : 4,
        opacity: opacityAnim,
        transform: [{ translateY: jumpAnim }, { scale: scaleAnim }, { rotate: spin }],
      }}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={handlePress}
        disabled={disabled}
        className="items-center justify-center bg-[#111] rounded-full"
        style={[
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderColor: '#fff',
            borderWidth: 5,
            ...Platform.select({
              ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 6 },
              android: { elevation: 4 },
            }),
          },
          isSelected && {
            backgroundColor: '#222',
            borderColor: '#fff',
            borderWidth: 8,
            ...Platform.select({
              ios: { shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 12 },
              android: { elevation: 15 },
            }),
          },
        ]}
      >
        <Text
          style={{
            fontSize: size * 0.8,
            lineHeight: size * 0.84,
            textAlign: 'center',
            includeFontPadding: false,
          }}
        >
          {item.emoji}
        </Text>
      </TouchableOpacity>

      <View className="items-center mt-3" style={{ gap: 2 }}>
        <Text
          className="font-bold text-center"
          style={{ color: '#fff', fontSize: isLargeSize ? 32 : 22 }}
        >
          {item.sinhala}
        </Text>
        <Text
          className="font-semibold text-center"
          style={{ color: '#fff', fontSize: isLargeSize ? 30 : 20 }}
        >
          {item.tamil}
        </Text>
        <Text
          className="text-center uppercase"
          style={{
            color: '#fff',
            fontSize: isLargeSize ? 28 : 18,
            fontWeight: isSelected ? '800' : '500',
          }}
        >
          {item.type}
        </Text>
      </View>
    </Animated.View>
  );
}