import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import AsyncStorage from '@react-native-async-storage/async-storage';

type TCurrencyMode = 'cash' | 'coin';
interface IConfig {
  currencyMode: TCurrencyMode;
  toggleCurrencyMode: () => void;
}

const storage = createJSONStorage(() => AsyncStorage);

const useConfig = create<IConfig>()(
  persist(
    set => ({
      currencyMode: 'cash',
      toggleCurrencyMode: () => set(state => ({ currencyMode: state.currencyMode === 'cash' ? 'coin' : 'cash' })),
    }),
    {
      name: 'config-storage',
      storage,
      partialize: state => ({
        currencyMode: state.currencyMode,
      }),
    }
  )
);

export default useConfig;
