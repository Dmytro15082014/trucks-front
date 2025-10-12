import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CamperFilter {
  location?: string;
  form?: string;
  equipment?: string[];
  transmission?: string;
  engine?: string;
  page?: number;
}

type TruckStore = {
  camper: CamperFilter;
  setCamper: (filters: Partial<CamperFilter>) => void;
  clearCamper: () => void;
};

const initialCamper: CamperFilter = {
  location: '',
  form: '',
  equipment: [],
  page: 1,
};

export const useSetTruckStore = create<TruckStore>()(
  persist(
    set => ({
      camper: initialCamper,
      setCamper: filters =>
        set(state => ({
          camper: { ...state.camper, ...filters },
        })),

      clearCamper: () => set({ camper: initialCamper }),
    }),
    {
      name: 'trucks',
      partialize: store => ({ camper: store.camper }),
    }
  )
);
