'use client';

import { getTruckById } from '@/lib/api/clientApi';
import { Camper } from '@/types/types';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import css from './TruckClient.module.css';
import Image from 'next/image';
import Link from 'next/link';

const TruckClient = () => {
  const params = useParams<{ id: string }>();
  const id = String(params?.id);

  const {
    data: truck,
    isSuccess,
    isLoading,
    isError,
    isPending,
  } = useQuery<Camper>({
    queryKey: ['camper', id],
    queryFn: () => getTruckById(id),
    enabled: !!id,
    refetchOnMount: false,
  });
  return (
    <section className={css.details}>
      {isPending && <p>Loading campers...</p>}
      {isError && (
        <p className={css.errorText}>
          Something went wrong. Please try again later.
        </p>
      )}
      {isSuccess && (
        <div className={css.head}>
          <h2 className={css.title}>{truck?.name}</h2>
          <p className={css.reviews}>
            ⭐{truck?.rating}
            <Link
              href={`/catalog/${truck?.id}`}
              className={css.reviewLink}
            >{`(${truck?.reviews?.length} Reviews)`}</Link>
          </p>
          <p className={css.location}>
            <svg width={16} height={16}>
              <use href={'/images/sprite.svg#icon-location'} />
            </svg>
            {truck?.location}
          </p>
        </div>
      )}
    </section>
  );
};

export default TruckClient;
