import { camperCategoryKeys } from '@/constants/categories';
import { Camper } from '@/types/types';

export function extractCamperCategories(camper: Camper) {
  type CategoryKey = (typeof camperCategoryKeys)[number];

  return camperCategoryKeys.reduce<
    Record<CategoryKey, Camper[CategoryKey] | undefined>
  >(
    (acc, key) => {
      const value = camper[key];
      if (value !== undefined && value !== false) {
        acc[key] = value;
      } else {
        acc[key] = undefined;
      }
      return acc;
    },
    {} as Record<CategoryKey, Camper[CategoryKey] | undefined>
  );
}
