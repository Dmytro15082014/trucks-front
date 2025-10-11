'use client';
import { Camper } from '@/types/types';
import { extractCamperCategories } from '@/utils/utils';
import css from './Category.module.css';
import Link from 'next/link';

type Prop = {
  variant: 'card' | 'filter';
  camper?: Camper;
  category?: string[];
};

const Category = ({ camper, variant, category }: Prop) => {
  const categories = camper ? extractCamperCategories(camper) : null;

  if (variant === 'card' && categories) {
    return (
      <ul className={css.catList}>
        {Object.entries(categories).map(
          ([key, value]) =>
            value && (
              <li key={key} className={css.cardCategory}>
                <svg width={20} height={20} className={css.catLogo}>
                  <use href={`/images/sprite.svg#icon-${key}`}></use>
                </svg>
                <span className={css.cardText}>
                  {typeof value === 'boolean' ? key : value}
                </span>
              </li>
            )
        )}
      </ul>
    );
  }
  if (variant === 'filter' && category) {
    return (
      <ul className={css.filterList}>
        {category?.map(cat => (
          <li key={cat}>
            <button type="button" className={css.filterItem}>
              <svg width={32} height={32}>
                <use href={`/images/sprite.svg#icon-${cat}`} />
              </svg>
              <Link href={`/catalog/filter/${cat}`} className={css.filterLink}>
                {cat}
              </Link>
            </button>
          </li>
        ))}
      </ul>
    );
  }
  return null;
};

export default Category;
