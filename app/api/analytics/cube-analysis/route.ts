import { NextRequest, NextResponse } from 'next/server';
import { getCubeAnalysis } from '@/services/db/analyticsService';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const studentName = searchParams.get('studentName') || undefined;
    const courseName = searchParams.get('courseName') || undefined;
    const year = searchParams.get('year') || undefined;

    const data = await getCubeAnalysis({ studentName, courseName, year });
    return NextResponse.json(data);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch cube analysis' }, { status: 500 });
  }
}
