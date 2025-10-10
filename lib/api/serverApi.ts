import { Camper } from '@/types/types';
import { nextServer } from './api';
import { TrucksResponseProp } from './clientApi';

export async function getTrucksServer(): Promise<Camper[]> {
  const { data } = await nextServer.get<TrucksResponseProp>('/campers');
  return data.items;
}
