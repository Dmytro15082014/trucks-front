import { NextRequest, NextResponse } from 'next/server';
import { api } from '../../api';

type Prop = {
  params: { id: string };
};

export async function GET(request: NextRequest, { params }: Prop) {
  try {
    const id = params.id;
    const res = await api.get(`/campers/${id}`);
    return NextResponse.json(res.data, { status: res.status });
  } catch (error) {
    console.error('Error fetching campers:', error);
    return NextResponse.json(
      { message: 'Failed to fetch campers' },
      { status: 500 }
    );
  }
}
