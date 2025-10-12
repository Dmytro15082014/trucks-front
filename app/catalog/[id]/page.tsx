import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import TruckClient from './TruckClient';
import { getTruckByIdServer } from '@/lib/api/serverApi';

type Props = {
  params: Promise<{ id: string }>;
};

const page = async ({ params }: Props) => {
  const { id } = await params;
  const queryClient = new QueryClient();

  queryClient.prefetchQuery({
    queryKey: ['camper', id],
    queryFn: () => getTruckByIdServer(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <TruckClient />
    </HydrationBoundary>
  );
};

export default page;
