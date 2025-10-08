import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import React from 'react';
import CampersClient from './CampersClient';
import { getTrucksServer } from '@/lib/api/serverApi';

const Catalog = async () => {
  const queryClient = new QueryClient();

  queryClient.prefetchQuery({
    queryKey: ['trucks'],
    queryFn: () => getTrucksServer(),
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
