import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import OddsButton from './OddsButton';

type Props = {
  game: GameLine;
};

const GameLineItem: React.FC<Props> = ({ game }) => {
  const renderTeamOdds = (team: TeamOdds) => (
    <View key={team.name} className="flex-row items-center gap-1">
      <View className="flex-[2] flex-row items-center gap-1">
        <View className="w-6 h-6 bg-[white] rounded-full" />
        <Text className="flex-1 text-xs text-[#00CFFF] font-light">{team.name}</Text>
      </View>
      <OddsButton spread={team.spread} total={team.total}/>
      <OddsButton spread={team.spread} total={team.total}/>
      <OddsButton spread={team.spread} total={team.total}/>
    </View>
  );

  return (
    <View className="gap-2">
      <View>
        {renderTeamOdds(game.teams.away)}
        <View className="flex-row items-center gap-1">
          <View className="flex-[2] flex-row items-center gap-1">
            <View className="flex-[1] border-b border-[#3D3D3D]" />
            <Text className="text-xs text-[#F9F5F9] font-light">@</Text>
            <View className="flex-[1] border-b border-[#3D3D3D]" />
          </View>
          <View className="flex-[3]" />
        </View>
        {renderTeamOdds(game.teams.home)}
      </View>
      <View className="flex-row items-center justify-between">
        <Text className="text-[10px] text-[#F9F5F9] font-medium">{game.startTime}</Text>
        <TouchableOpacity className="flex-row items-center gap-1">
          <Text className="text-[8px] text-[#00CFFF] font-medium">More Wagers</Text>
          <Feather name="chevron-right" size={16} color="#00CFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default GameLineItem;
