import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Booking from '@/lib/models/Booking';

export async function GET(request: NextRequest, { params }: { params: { trackingCode: string } }) {
  try {
    const { trackingCode } = params;

    await connectToDatabase();

    const booking = await Booking.findOne({ trackingCode }).populate('driverId');
    if (!booking) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }

    return NextResponse.json(booking);
  } catch (error) {
    console.error('Tracking error:', error);
    return NextResponse.json({ error: 'Failed to fetch booking' }, { status: 500 });
  }
}
