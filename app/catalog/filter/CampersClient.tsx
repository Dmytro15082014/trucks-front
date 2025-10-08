'use client';
import Button from '@/components/UI/Button';
import { getTrucks } from '@/lib/api/clientApi';
import { Camper } from '@/types/types';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import React from 'react';

const CampersClient = () => {
  const { data: items = [] } = useQuery<Camper[]>({
    queryKey: ['trucks'],
    queryFn: () => getTrucks(),
    refetchOnMount: false,
    placeholderData: keepPreviousData,
  });

  return (
    <ul>
      {items.map((camper: Camper) => (
        <li key={camper.id}>
          <article>
            <Image
              src={camper.gallery[0].original}
              height={320}
              width={292}
              alt="Camper Logo"
            />
            <div>
              <h2>{camper.name}</h2>
              <p>{camper.price}</p>
              <button type="button"></button>
            </div>
            <section>
              <p>{camper.rating}</p>
              <p>{camper.location}</p>
            </section>
            <p>{camper.description}</p>
            {/*category*/}
            <Button label={'Show more'} type={'button'}></Button>
          </article>
        </li>
      ))}
    </ul>
  );
};

export default CampersClient;
