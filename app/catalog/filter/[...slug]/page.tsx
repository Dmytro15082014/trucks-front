import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import React from 'react';
import { getTrucksServer } from '@/lib/api/serverApi';
import CampersClient from './CampersClient';
import { Camper } from '@/types/types';

type Props = {
  slug: Camper;
};

const Catalog = async ({ slug }: Props) => {
  const queryClient = new QueryClient();
  const params = await slug;

  queryClient.prefetchQuery({
    queryKey: ['trucks', params],
    queryFn: () => getTrucksServer(params, 1),
  });

  return (
    <>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <CampersClient />
      </HydrationBoundary>
    </>
  );
};

export default Catalog;
