import { NextRequest, NextResponse } from 'next/server';
import { api } from '../api';

export async function GET(request: NextRequest) {
  try {
    const params = Object.fromEntries(
      new URL(request.url).searchParams.entries()
    );
    const page = Number(request.nextUrl.searchParams.get('page') ?? 1);
    const res = await api('/campers', {
      params: { ...params, page, limit: 4 },
    });
    return NextResponse.json(res.data, { status: res.status });
  } catch (error) {
    console.error('Error fetching campers:', error);
    return NextResponse.json(
      { message: 'Failed to fetch campers' },
      { status: 500 }
    );
  }
}
