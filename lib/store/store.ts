import { Camper } from '@/types/types';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type TruckStore = {
  camper: Camper;
  setCamper: (camper: Camper) => void;
  clearCamper: () => void;
};

const initialCamper: Camper = {
  location: '',
};

export const useSetTruckStore = create<TruckStore>()(
  persist(
    set => {
      return {
        camper: initialCamper,
        setCamper: (filterCamper: Camper) => {
          return set({ camper: filterCamper });
        },
        clearCamper: () => {
          return set({ camper: initialCamper });
        },
      };
    },
    {
      name: 'trucks',
      partialize: store => {
        return { camper: store.camper };
      },
    }
  )
);
