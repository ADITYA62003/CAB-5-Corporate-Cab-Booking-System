import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Booking from '@/lib/models/Booking';

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const body = await request.json();
    const trackingCode = `CAB${Date.now().toString().slice(-6)}`;

    const newBooking = new Booking({
      trackingCode,
      ...body,
      status: 'pending',
    });

    await newBooking.save();

    return NextResponse.json({ success: true, trackingCode }, { status: 201 });
  } catch (error) {
    console.error('Booking error:', error);
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectToDatabase();
    const bookings = await Booking.find().sort({ createdAt: -1 }).limit(20).populate('driverId');
    return NextResponse.json(bookings);
  } catch (error) {
    console.error('Bookings list error:', error);
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 });
  }
}
