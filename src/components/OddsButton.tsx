import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import useConfig from '@/store/useConfig';

type Props = {
  spread: string;
  total: string;
};

const OddsButton: React.FC<Props> = ({ spread, total }) => {
  const { currencyMode } = useConfig();

  const textColor = currencyMode === 'cash' ? 'text-[#28A745]' : 'text-[#FFC107]';

  return (
    <TouchableOpacity className="flex-[1] gap-1 py-1.5 items-center justify-center border border-[#00CFFF] rounded-full">
      <Text className={`text-[10px] font-bold ${textColor}`}>{spread}</Text>
      <Text className={`text-[10px] font-medium ${textColor}`}>{total}</Text>
    </TouchableOpacity>
  );
};

export default OddsButton;
