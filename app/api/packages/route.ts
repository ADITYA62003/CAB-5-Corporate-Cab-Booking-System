import { NextRequest, NextResponse } from 'next/server';
import { dbOperations } from '@/lib/db-models';
import { ObjectId } from 'mongodb';

function generateTrackingCode(): string {
  return 'PKG' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const packageId = searchParams.get('id');
    const trackingCode = searchParams.get('trackingCode');

    if (packageId) {
      const pkg = await dbOperations.getPackageById(packageId);
      if (!pkg) {
        return NextResponse.json({ error: 'Package not found' }, { status: 404 });
      }
      return NextResponse.json(pkg);
    }

    if (trackingCode) {
      const pkg = await dbOperations.getPackageByTrackingCode(trackingCode);
      if (!pkg) {
        return NextResponse.json({ error: 'Package not found' }, { status: 404 });
      }
      return NextResponse.json(pkg);
    }

    const packages = await dbOperations.getAllPackages();
    return NextResponse.json(packages);
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch packages' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      bookingId,
      senderName,
      senderPhone,
      recipientName,
      recipientPhone,
      recipientAddress,
      description,
      weight,
      dimensions,
    } = body;

    if (
      !bookingId ||
      !senderName ||
      !senderPhone ||
      !recipientName ||
      !recipientPhone ||
      !recipientAddress ||
      !description ||
      weight === undefined
    ) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const trackingCode = generateTrackingCode();

    const packageId = await dbOperations.createPackage({
      bookingId: new ObjectId(bookingId),
      senderName,
      senderPhone,
      recipientName,
      recipientPhone,
      recipientAddress,
      description,
      weight,
      dimensions,
      trackingCode,
      status: 'pending',
    });

    return NextResponse.json(
      { id: packageId, trackingCode, message: 'Package created successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to create package' },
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
        { error: 'Package ID is required' },
        { status: 400 }
      );
    }

    await dbOperations.updatePackage(id, updates);
    return NextResponse.json({ message: 'Package updated successfully' });
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to update package' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const packageId = searchParams.get('id');

    if (!packageId) {
      return NextResponse.json(
        { error: 'Package ID is required' },
        { status: 400 }
      );
    }

    await dbOperations.deletePackage(packageId);
    return NextResponse.json({ message: 'Package deleted successfully' });
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to delete package' },
      { status: 500 }
    );
  }
}
