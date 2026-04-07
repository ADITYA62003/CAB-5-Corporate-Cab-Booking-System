import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Driver from '@/lib/models/Driver';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();

    const drivers = await Driver.find({ status: 'available' }).limit(10);
    return NextResponse.json(drivers);
  } catch (error) {
    console.error('Drivers error:', error);
    return NextResponse.json({ error: 'Failed to fetch drivers' }, { status: 500 });
  }
}
