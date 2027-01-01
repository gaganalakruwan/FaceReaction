import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  TextInputProps, ViewStyle,
} from 'react-native';

interface InputFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  rightLabel?: React.ReactNode;
  onRightPress?: () => void;
  containerStyle?: ViewStyle;
  icon?: React.ReactNode;
  dark?: boolean;
}

export default function InputField({
  label, error, hint, rightLabel, onRightPress,
  containerStyle, icon, dark = false, ...props
}: InputFieldProps) {
  const [focused, setFocused] = useState(false);

  const borderColor = error ? '#FF3B30' : focused ? '#4CAF50' : dark ? '#444' : '#E5E5EA';

  return (
    <View className="mb-4" style={containerStyle}>

      {(label || rightLabel) && (
        <View className="flex-row justify-between mb-1.5">
          {label && (
            <Text
              className={`text-[13px] font-bold ${dark ? 'text-white' : 'text-[#1A1A2E]'}`}
            >
              {label}
            </Text>
          )}
          {rightLabel && (
            <TouchableOpacity onPress={onRightPress}>
              {typeof rightLabel === 'string' ? (
                <Text className="text-[13px] font-bold text-[#007AFF]">{rightLabel}</Text>
              ) : (
                rightLabel
              )}
            </TouchableOpacity>
          )}
        </View>
      )}

      <View
        className={`flex-row items-center rounded-xl px-3.5 ${dark ? 'bg-[#222]' : 'bg-[#FAFAFA]'}`}
        style={{ borderWidth: 1.5, borderColor }}
      >
        {icon && (
          <View className="mr-2">{icon}</View>
        )}
        <TextInput
          className={`flex-1 text-[15px] py-3 ${dark ? 'text-white' : 'text-[#1A1A2E]'}`}
          placeholderTextColor={dark ? '#777' : '#BCBCBC'}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...props}
        />
      </View>

      {error && (
        <Text className="text-[12px] text-[#FF3B30] font-semibold mt-1">{error}</Text>
      )}
      {hint && !error && (
        <Text className="text-[12px] text-[#8E8E93] mt-1">{hint}</Text>
      )}

    </View>
  );
}