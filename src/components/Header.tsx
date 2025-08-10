import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import Feather from '@expo/vector-icons/Feather';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  onPressSearch?: () => void;
  onPressLogIn?: () => void;
  onPressJoin?: () => void;
};

const Header: React.FC<Props> = ({ onPressSearch, onPressLogIn, onPressJoin }) => {
  return (
    <SafeAreaView>
      <View className="flex-row items-center justify-between bg-[#1A1A1A] px-3 py-4">
        <View className="flex-row items-center">
          <View className="">
            <Image source={require('@/assets/logo.png')} className="w-[115] h-[34]" contentFit="cover" />
          </View>
        </View>

        <View className="flex-row items-center gap-2">
          <TouchableOpacity className="w-6 h-6 justify-center items-center" onPress={onPressSearch}>
            <Feather name="search" size={24} color="#F9F5F9" />
          </TouchableOpacity>
          <TouchableOpacity className="bg-[#00A2D4] px-3 py-2 rounded-xl" onPress={onPressLogIn}>
            <Text className="text-[#F9F5F9] text-[10px] font-medium">Log In</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-[#065974] px-3 py-2 rounded-xl" onPress={onPressJoin}>
            <Text className="text-[#F9F5F9] text-[10px] font-medium">Join</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Header;
