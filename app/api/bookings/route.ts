import { NextRequest, NextResponse } from 'next/server';
import { dbOperations } from '@/lib/db-models';
import { ObjectId } from 'mongodb';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const bookingId = searchParams.get('id');
    const customerId = searchParams.get('customerId');
    const driverId = searchParams.get('driverId');

    if (bookingId) {
      const booking = await dbOperations.getBookingById(bookingId);
      if (!booking) {
        return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
      }
      return NextResponse.json(booking);
    }

    if (customerId) {
      const bookings = await dbOperations.getBookingsByCustomer(customerId);
      return NextResponse.json(bookings);
    }

    if (driverId) {
      const bookings = await dbOperations.getBookingsByDriver(driverId);
      return NextResponse.json(bookings);
    }

    const bookings = await dbOperations.getAllBookings();
    return NextResponse.json(bookings);
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      customerId,
      pickupLocation,
      dropoffLocation,
      bookingType,
      estimatedDistance,
      estimatedFare,
      paymentMethod,
    } = body;

    if (
      !customerId ||
      !pickupLocation ||
      !dropoffLocation ||
      !bookingType ||
      estimatedDistance === undefined ||
      estimatedFare === undefined ||
      !paymentMethod
    ) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const bookingId = await dbOperations.createBooking({
      customerId: new ObjectId(customerId),
      pickupLocation,
      dropoffLocation,
      bookingType,
      estimatedDistance,
      estimatedFare,
      status: 'pending',
      bookingTime: new Date(),
      paymentMethod,
      paymentStatus: 'pending',
    });

    return NextResponse.json(
      { id: bookingId, message: 'Booking created successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Booking ID is required' },
        { status: 400 }
      );
    }

    await dbOperations.updateBooking(id, updates);
    return NextResponse.json({ message: 'Booking updated successfully' });
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to update booking' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const bookingId = searchParams.get('id');

    if (!bookingId) {
      return NextResponse.json(
        { error: 'Booking ID is required' },
        { status: 400 }
      );
    }

    await dbOperations.deleteBooking(bookingId);
    return NextResponse.json({ message: 'Booking deleted successfully' });
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to delete booking' },
      { status: 500 }
    );
  }
}
