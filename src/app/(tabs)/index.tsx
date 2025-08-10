import { FlatList, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Header from '@/components/Header';
import { homeScreenData } from '@/constants/homeScreenData';
import GameLineItem from '@/components/GameLineItem';
import useConfig from '@/store/useConfig';

export default function HomeScreen() {
  const { currencyMode, toggleCurrencyMode } = useConfig();

  const onToggleMode = () => {
    toggleCurrencyMode();
  };

  return (
    <View className="flex-1 bg-bg-primary">
      <Header />
      <ScrollView>
        <View className="gap-6 pt-6">
          <View className="gap-3">
            <View className="flex-row justify-start">
              <TouchableOpacity>
                <Feather name="chevron-left" size={24} color="#F9F5F9" />
              </TouchableOpacity>
            </View>
            <View className="gap-6">
              <View className="gap-1 items-center">
                <View className="flex-row gap-3 items-center">
                  <View className="flex-row items-center">
                    <Image source={homeScreenData.league.logo} className="w-[42] h-[28]" contentFit="cover" />
                    <Text className="text-lg text-[#F9F5F9] font-bold">{homeScreenData.league.name}</Text>
                  </View>
                  <TouchableOpacity>
                    <Feather name="chevron-down" size={16} color="#00CFFF" />
                  </TouchableOpacity>
                </View>
                <Text className="text-xs text-[#F9F5F9] font-light">{homeScreenData.league.gamesAvailable} Games Available</Text>
              </View>
              <View className="px-3">
                <LinearGradient
                  colors={['#3C79E4', '#A75FDB']}
                  start={{ x: 0, y: 1 }}
                  end={{ x: 1, y: 0 }}
                  className="p-3 rounded-xl gap-3">
                  <View className="flex-row justify-start">
                    <TouchableOpacity className="flex-row px-3 py-1 rounded-full gap-1 bg-[#F9F5F9]">
                      <FontAwesome5 name="fire" size={12} color="#FC6AD5" />
                      <Text className="text-[10px] text-[#1A1A1A] font-medium">{homeScreenData.peoplePlaced} People Placed</Text>
                    </TouchableOpacity>
                  </View>
                  <View className="flex-row justify-between">
                    <View className="gap-1">
                      {homeScreenData.teams.map((team, idx) => (
                        <View key={team.name + idx} className="flex-row gap-2 items-center">
                          <View className="w-8 h-8 bg-[white] rounded-full" />
                          <Text className="text-xs text-[#F9F5F9] font-semibold">{team.name}</Text>
                        </View>
                      ))}
                    </View>
                    <View>
                      <Text className="text-[10px] text-[#F9F5F9] font-medium">{homeScreenData.gameDate}</Text>
                    </View>
                  </View>
                </LinearGradient>
              </View>
            </View>
            <View className="flex-row px-3 gap-3">
              {homeScreenData.tabs.map((tab, idx) => (
                <TouchableOpacity
                  key={tab.label + idx}
                  className={`flex-1 py-2 items-center ${tab.selected ? 'border-b border-[#00CFFF]' : ''}`}>
                  <Text className={`text-xs font-semibold ${tab.selected ? 'text-[#00CFFF]' : 'text-[#F9F5F9]'}`}>{tab.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View className="gap-3">
            <View className="flex-row px-3 items-center justify-between">
              <Text className="text-xs text-[#F9F5F9] font-semibold">Game Lines</Text>
              <TouchableOpacity onPress={onToggleMode} className="ml-auto mr-10">
                <Text className={`text-xs font-semibold ${currencyMode === 'cash' ? 'text-[#28A745]' : 'text-[#FFC107]'}`}>
                  Mode: {currencyMode.toUpperCase()}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity>
                <Feather name="chevron-up" size={16} color="#F74FC6" />
              </TouchableOpacity>
            </View>
            <View className="gap-5 px-3">
              <View className="flex-row items-center py-2 rounded-full bg-[#3D3D3D] gap-1">
                <View className="flex-[2] h-[15]" />
                {homeScreenData.gameLineHeaders.map((header, idx) => (
                  <Text key={header + idx} className="flex-[1] text-[8px] text-[#F9F5F9] font-light text-center">
                    {header}
                  </Text>
                ))}
              </View>
              <FlatList
                scrollEnabled={false}
                data={homeScreenData.gameLines}
                ItemSeparatorComponent={() => <View className="w-full my-5 border-b border-[#3D3D3D]" />}
                renderItem={({ item }) => <GameLineItem game={item} />}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
