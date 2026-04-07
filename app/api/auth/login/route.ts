import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import User from '@/lib/models/User';
import bcrypt from 'bcryptjs';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();
    console.log('Login attempt for email:', email);

    await connectToDatabase();

    const user = await User.findOne({ email: email.toLowerCase() });
    console.log('Found user:', !!user ? 'yes' : 'no', user?.role);

    if (!user) {
      console.log('User not found');
      return NextResponse.json({ error: 'User not found' }, { status: 401 });
    }

    if (!user.isActive) {
      console.log('User inactive');
      return NextResponse.json({ error: 'Account inactive. Contact support.' }, { status: 401 });
    }

    if (user.role !== 'admin') {
      console.log('Not admin role');
      return NextResponse.json({ error: 'Admin access only' }, { status: 403 });
    }

    const isValidPassword = await user.comparePassword(password);
    if (!isValidPassword) {
      console.log('Invalid password');
      return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
    }

    console.log('Login successful for admin:', user.email);

    // Simple JWT-like token (in production use jsonwebtoken)
    const token = Buffer.from(`${user._id}:${user.role}`).toString('base64');

    const response = NextResponse.json({
      success: true,
      user: { id: user._id, email: user.email, role: user.role, name: user.name },
      token,
    });

    response.cookies.set('authToken', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production' });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
