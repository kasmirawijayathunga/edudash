import { NextRequest, NextResponse } from 'next/server';
import { getInstructorRevenue } from '@/services/db/analyticsService';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const instructorID = searchParams.get('instructorID') || undefined;
    const startDate = searchParams.get('startDate') || undefined;
    const endDate = searchParams.get('endDate') || undefined;
    
    const data = await getInstructorRevenue({ instructorID, startDate, endDate });
    return NextResponse.json(data);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch instructor revenue' }, { status: 500 });
  }
}
