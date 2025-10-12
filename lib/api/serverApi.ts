import { Camper } from '@/types/types';
import { nextServer } from './api';
import { TrucksResponseProp } from './clientApi';

export async function getTrucksServer(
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
  return data.items;
}

export async function getTruckByIdServer(id: string): Promise<Camper> {
  const { data } = await nextServer.get<Camper>(`/campers/${id}`);
  return data;
}
