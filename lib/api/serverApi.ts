import { nextServer } from './api';

export async function getTrucksServer() {
  const res = await nextServer.get('/campers');
  return res;
}
