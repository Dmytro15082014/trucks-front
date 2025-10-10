import { Camper } from '@/types/types';
import { nextServer } from './api';

export interface TrucksResponseProp {
  total: number;
  items: Camper[];
}

export async function getTrucks(): Promise<Camper[]> {
  const { data } = await nextServer.get<TrucksResponseProp>('/campers');
  return data?.items ?? [];
}
