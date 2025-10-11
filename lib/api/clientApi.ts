import { Camper } from '@/types/types';
import { nextServer } from './api';

export interface TrucksResponseProp {
  total: number;
  items: Camper[];
}

export async function getTrucks(
  camper: Camper,
  page: number
): Promise<Camper[]> {
  const params = {
    ...camper,
    page,
    limit: 4,
  };
  const { data } = await nextServer.get<TrucksResponseProp>('/campers', {
    params,
  });
  return data.items ?? [];
}
