import { NextRequest, NextResponse } from 'next/server';
import { dbOperations } from '@/lib/db-models';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const driverId = searchParams.get('id');
    const activeOnly = searchParams.get('active') === 'true';

    if (driverId) {
      const driver = await dbOperations.getDriverById(driverId);
      if (!driver) {
        return NextResponse.json({ error: 'Driver not found' }, { status: 404 });
      }
      const { password, ...driverWithoutPassword } = driver;
      return NextResponse.json(driverWithoutPassword);
    }

    const drivers = activeOnly
      ? await dbOperations.getActiveDrivers()
      : await dbOperations.getAllDrivers();

    const driversWithoutPasswords = drivers.map(driver => {
      const { password, ...driverWithoutPassword } = driver;
      return driverWithoutPassword;
    });

    return NextResponse.json(driversWithoutPasswords);
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch drivers' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      email,
      password,
      name,
      phone,
      address,
      licenseNumber,
      vehicleType,
      vehicleNumber,
    } = body;

    if (
      !email ||
      !password ||
      !name ||
      !phone ||
      !address ||
      !licenseNumber ||
      !vehicleType ||
      !vehicleNumber
    ) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const existingDriver = await dbOperations.getUserByEmail(email);
    if (existingDriver) {
      return NextResponse.json(
        { error: 'Driver already exists' },
        { status: 409 }
      );
    }

    const driverId = await dbOperations.createDriver({
      email,
      password, // In production, hash the password with bcrypt
      name,
      phone,
      address,
      role: 'driver',
      licenseNumber,
      vehicleType,
      vehicleNumber,
    });

    return NextResponse.json(
      { id: driverId, message: 'Driver created successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to create driver' },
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
        { error: 'Driver ID is required' },
        { status: 400 }
      );
    }

    await dbOperations.updateDriver(id, updates);
    return NextResponse.json({ message: 'Driver updated successfully' });
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to update driver' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const driverId = searchParams.get('id');

    if (!driverId) {
      return NextResponse.json(
        { error: 'Driver ID is required' },
        { status: 400 }
      );
    }

    await dbOperations.deleteDriver(driverId);
    return NextResponse.json({ message: 'Driver deleted successfully' });
  } catch (error) {
    console.error('[v0] API Error:', error);
    return NextResponse.json(
      { error: 'Failed to delete driver' },
      { status: 500 }
    );
  }
}
