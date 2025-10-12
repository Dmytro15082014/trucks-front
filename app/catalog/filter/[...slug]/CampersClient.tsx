'use client';
import Category from '@/components/Category/Category';
import Button from '@/components/UI/Button';
import { getTrucks } from '@/lib/api/clientApi';
import { Camper } from '@/types/types';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import css from '../../../../components/CamperClient/CamperClient.module.css';
import Link from 'next/link';
import { useSetTruckStore } from '@/lib/store/store';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const CampersClient = () => {
  const { camper } = useSetTruckStore();
  const [page, setPage] = useState<number>(1);
  const [allItems, setAllItems] = useState<Camper[]>([]);
  const router = useRouter();

  const {
    data: items = [],
    isSuccess,
    isPending,
    isError,
  } = useQuery<Camper[]>({
    queryKey: ['trucks', camper, page],
    queryFn: () => getTrucks(camper, page),
    refetchOnMount: false,
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    setAllItems([]);
    setPage(1);
  }, [camper]);

  useEffect(() => {
    if (isSuccess && items.length > 0) {
      setAllItems(prev => {
        const newItems = items.filter(
          truck => !prev.some(existing => existing.id === truck.id)
        );
        return [...prev, ...newItems];
      });
    }
  }, [items, isSuccess]);

  const handleLoadMore = () => {
    setPage(prev => prev + 1);
  };

  const handleShowDetails = (id: string | undefined) => {
    if (!id) return;
    router.push(`/catalog/${id}`);
    console.log(typeof id);
  };

  return (
    <>
      <ul className={css.camperList}>
        {isPending && <p>Loading campers...</p>}
        {isError && (
          <p className={css.errorText}>
            Something went wrong. Please try again later.
          </p>
        )}
        {isSuccess &&
          allItems.map((truck: Camper) => (
            <li key={truck.id} className={css.camperItem}>
              <Image
                src={truck.gallery?.[0]?.thumb ?? '/images/no-image.jpg'}
                height={320}
                width={292}
                alt="Camper Logo"
              />
              <article>
                <div className={css.head}>
                  <h2 className={css.title}>{truck.name}</h2>
                  <p className={css.price}>€{truck.price}</p>
                  <button type="button" className={css.heart}>
                    <svg width={26} height={24}>
                      <use href={'/images/sprite.svg#icon-heart'} />
                    </svg>
                  </button>
                </div>
                <div className={css.rating}>
                  <p className={css.reviews}>
                    ⭐{truck.rating}
                    <Link
                      href={`/catalog/${truck.id}`}
                      className={css.reviewLink}
                    >{`(${truck.reviews?.length} Reviews)`}</Link>
                  </p>
                  <p className={css.location}>
                    <svg width={16} height={16}>
                      <use href={'/images/sprite.svg#icon-location'} />
                    </svg>
                    {truck.location}
                  </p>
                </div>
                <p>{truck.description}</p>
                <Category camper={truck} variant="card" />
                <Button
                  label={'Show more'}
                  type={'button'}
                  onClick={() => handleShowDetails(truck?.id)}
                ></Button>
              </article>
            </li>
          ))}

        <div className={css.btnContainer}>
          <button
            type="button"
            className={css.btnLoader}
            onClick={handleLoadMore}
            disabled={isPending}
          >
            {isPending ? 'Loading...' : 'Load more'}
          </button>
        </div>
      </ul>
    </>
  );
};

export default CampersClient;
