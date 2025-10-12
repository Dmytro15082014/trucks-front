import { Camper } from '@/types/types';
import { nextServer } from './api';
import { CamperFilter } from '../store/store';

export interface TrucksResponseProp {
  total: number;
  items: Camper[];
}

export async function getTrucks(
  camper: CamperFilter,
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

export async function getTruckById(id: string): Promise<Camper> {
  const { data } = await nextServer.get<Camper>(`/campers/${id}`);
  return data;
}
