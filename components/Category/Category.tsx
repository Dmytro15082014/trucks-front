'use client';
import { Camper } from '@/types/types';
import { extractCamperCategories } from '@/utils/utils';
import css from './Category.module.css';

type Prop = {
  variant: 'card' | 'filter';
  camper?: Camper;
  category?: string[];
  onFilter?: (cat: string) => void;
  selected?: string | string[] | undefined;
};

const Category = ({ camper, variant, category, onFilter, selected }: Prop) => {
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
        {category?.map(cat => {
          const isActive = Array.isArray(selected)
            ? selected.includes(cat)
            : selected === cat;
          return (
            <li
              key={cat}
              className={`${css.filterItem} ${isActive ? css.active : ''}`}
            >
              <button
                type="button"
                className={css.btnCat}
                onClick={() => onFilter?.(cat)}
              >
                <svg width={32} height={32}>
                  <use
                    href={
                      cat === 'automatic'
                        ? `/images/sprite.svg#icon-transmission`
                        : `/images/sprite.svg#icon-${cat}` && cat === 'petrol'
                          ? `/images/sprite.svg#icon-engine`
                          : `/images/sprite.svg#icon-${cat}`
                    }
                  />
                </svg>
                <span className={css.filterLink}>{cat}</span>
              </button>
            </li>
          );
        })}
      </ul>
    );
  }
  return null;
};

export default Category;
