import { NextRequest, NextResponse } from 'next/server';
import { dbOperations } from '@/lib/db-models';
import { ObjectId } from 'mongodb';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const paymentId = searchParams.get('id');

    if (paymentId) {
      const payment = await dbOperations.getPaymentById(paymentId);
      if (!payment) {
        return NextResponse.json({ error: 'Payment not found' }, { status: 404 });
      }
      return NextResponse.json(payment);
    }

    const payments = await dbOperations.getAllPayments();
    return NextResponse.json(payments);
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch payments' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { bookingId, amount, paymentMethod, transactionId } = body;

    if (!bookingId || amount === undefined || !paymentMethod) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const paymentId = await dbOperations.createPayment({
      bookingId: new ObjectId(bookingId),
      amount,
      paymentMethod,
      transactionId,
      status: 'pending',
    });

    return NextResponse.json(
      { id: paymentId, message: 'Payment created successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to create payment' },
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
        { error: 'Payment ID is required' },
        { status: 400 }
      );
    }

    await dbOperations.updatePayment(id, updates);
    return NextResponse.json({ message: 'Payment updated successfully' });
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to update payment' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const paymentId = searchParams.get('id');

    if (!paymentId) {
      return NextResponse.json(
        { error: 'Payment ID is required' },
        { status: 400 }
      );
    }

    await dbOperations.deletePayment(paymentId);
    return NextResponse.json({ message: 'Payment deleted successfully' });
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to delete payment' },
      { status: 500 }
    );
  }
}
