import { NextRequest, NextResponse } from 'next/server';
import { getEnrollmentStatus } from '@/services/db/analyticsService';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const courseID = searchParams.get('courseID') || undefined;
    const year = searchParams.get('year') || undefined;
    const category = searchParams.get('category') || undefined;

    const data = await getEnrollmentStatus({ courseID, year, category });
    return NextResponse.json(data);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch enrollment status' }, { status: 500 });
  }
}
