import { NextRequest } from 'next/server';

type Prop = {
  params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, params: Prop) {}
