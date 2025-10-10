'use client';
import Category from '@/components/Category/Category';
import Button from '@/components/UI/Button';
import { getTrucks } from '@/lib/api/clientApi';
import { Camper } from '@/types/types';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import css from '../../../components/CamperClient/CamperClient.module.css';
import Link from 'next/link';

const CampersClient = () => {
  const { data: items = [] } = useQuery<Camper[]>({
    queryKey: ['trucks'],
    queryFn: () => getTrucks(),
    refetchOnMount: false,
    placeholderData: keepPreviousData,
  });

  return (
    <ul className={css.camperList}>
      {items.map((camper: Camper) => (
        <li key={camper.id} className={css.camperItem}>
          <Image
            src={camper.gallery[0].original}
            height={320}
            width={292}
            alt="Camper Logo"
          />
          <article>
            <div className={css.head}>
              <h2 className={css.title}>{camper.name}</h2>
              <p className={css.price}>€{camper.price}</p>
              <button type="button" className={css.heart}>
                <svg width={26} height={24}>
                  <use href={'/images/sprite.svg#icon-heart'} />
                </svg>
              </button>
            </div>
            <div className={css.rating}>
              <p className={css.reviews}>
                ⭐{camper.rating}
                <Link
                  href={`/catalog/${camper.id}`}
                  className={css.reviewLink}
                >{`(${camper.reviews?.length} Reviews)`}</Link>
              </p>
              <p className={css.location}>
                <svg width={16} height={16}>
                  <use href={'/images/sprite.svg#icon-location'} />
                </svg>
                {camper.location}
              </p>
            </div>
            <p>{camper.description}</p>
            <Category camper={camper} variant="card" />
            <Button label={'Show more'} type={'button'}></Button>
          </article>
        </li>
      ))}
    </ul>
  );
};

export default CampersClient;
