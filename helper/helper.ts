import { CamperFilter } from '@/lib/store/store';

export function getUrl(camper: CamperFilter) {
  const entries = Object.entries(camper).filter(
    ([, value]) => value !== undefined && value !== false
  );
  const params = new URLSearchParams();
  for (const [key, value] of entries) {
    params.append(key, String(value));
    return params.toString();
  }
}
