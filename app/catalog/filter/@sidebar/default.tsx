import Category from '@/components/Category/Category';
import css from './Aside.module.css';
import Button from '@/components/UI/Button';
import { CategoriesKey, FormTruck } from '@/constants/categories';

const sidebar = () => {
  return (
    <>
      <div>
        <h3 className={css.asideTitle}>Location</h3>
        <div className={css.inputContainer}>
          <svg width={20} height={20} className={css.locationLogo}>
            <use href={'/images/sprite.svg#icon-location'} />
          </svg>
          <input
            type="text"
            placeholder="Kyiv, Ukraine"
            className={css.inputLocation}
            name="location"
          />
        </div>
      </div>
      <p className={css.filterTitle}>Filter</p>
      <div>
        <h2 className={css.equipTitle}>Vehicle equipment</h2>
        <Category variant="filter" category={CategoriesKey} />
      </div>
      <div>
        <h2 className={css.equipTitle}>Vehicle type</h2>
        <ul>
          <Category variant="filter" category={FormTruck}></Category>
        </ul>
      </div>
      <Button label={'Search'} type={'button'} />
    </>
  );
};

export default sidebar;
