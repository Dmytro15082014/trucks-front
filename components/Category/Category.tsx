import { Camper } from '@/types/types';
import { extractCamperCategories } from '@/utils/utils';
import css from './Category.module.css';

type Prop = {
  camper: Camper;
  variant?: 'card' | 'filter';
};

const Category = ({ camper, variant }: Prop) => {
  const categories = extractCamperCategories(camper);

  return (
    <>
      {variant === 'card' && (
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
      )}
    </>
  );
};

export default Category;
