import { NextRequest, NextResponse } from 'next/server';
import { getMonthlyEnrollments } from '@/services/db/analyticsService';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const year = searchParams.get('year') || undefined;
    const category = searchParams.get('category') || undefined;

    const data = await getMonthlyEnrollments({ year, category });
    return NextResponse.json(data);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch monthly enrollments' }, { status: 500 });
  }
}
