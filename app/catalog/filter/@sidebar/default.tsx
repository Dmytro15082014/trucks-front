'use client';
import Category from '@/components/Category/Category';
import css from './Aside.module.css';
import Button from '@/components/UI/Button';
import { CategoriesKey, FormTruck } from '@/constants/categories';
import { useEffect, useState } from 'react';
import { useDebounce } from 'use-debounce';
import { CamperFilter, useSetTruckStore } from '@/lib/store/store';

const Sidebar = () => {
  const { setCamper } = useSetTruckStore();
  const [location, setLocation] = useState<string>('');
  const [debouncedSearch] = useDebounce(location, 300);
  const [filter, setFilters] = useState<CamperFilter>({
    location: '',
    form: '',
    equipment: [],
    transmission: '',
    engine: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocation(e.target.value);
  };

  useEffect(() => {
    setCamper({ location: debouncedSearch });
  }, [setCamper, debouncedSearch]);

  const handleFormFilter = (value: string) => {
    setFilters({ form: value });
  };

  const handleEquipmentFilter = (value: string) => {
    if (value === 'automatic') {
      setFilters({ ...filter, transmission: value });
      return;
    }
    if (value === 'petrol') {
      setFilters({ ...filter, engine: value });
      return;
    }
    setFilters({ ...filter, [value]: true });
  };

  const handleSearch = () => {
    setCamper({ ...filter });
    setFilters({
      location: '',
      form: '',
      equipment: [],
      transmission: '',
      engine: '',
    });
  };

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
            onChange={handleChange}
          />
        </div>
      </div>
      <p className={css.filterTitle}>Filter</p>
      <div>
        <h2 className={css.equipTitle}>Vehicle equipment</h2>
        <Category
          variant="filter"
          category={CategoriesKey}
          onFilter={handleEquipmentFilter}
          selected={filter.equipment || filter.transmission || filter.engine}
        />
      </div>
      <div>
        <h2 className={css.equipTitle}>Vehicle type</h2>
        <ul className={css.formList}>
          <Category
            variant="filter"
            category={FormTruck}
            onFilter={handleFormFilter}
            selected={filter.form}
          ></Category>
        </ul>
      </div>
      <Button label={'Search'} type={'button'} onClick={handleSearch} />
    </>
  );
};

export default Sidebar;
