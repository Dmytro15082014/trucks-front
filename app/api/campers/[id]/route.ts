import { NextRequest, NextResponse } from 'next/server';
import { api } from '../../api';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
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
