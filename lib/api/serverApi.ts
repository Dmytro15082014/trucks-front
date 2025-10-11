import { Camper } from '@/types/types';
import { nextServer } from './api';
import { TrucksResponseProp } from './clientApi';

export async function getTrucksServer(camper: Camper): Promise<Camper[]> {
  const params = {
    ...camper,
    limit: 4,
  };
  const { data } = await nextServer.get<TrucksResponseProp>('/campers', {
    params,
  });
  return data.items;
}
