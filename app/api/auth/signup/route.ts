import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import User from '@/lib/models/User';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    console.log('Signup attempt:', { email, passwordLength: password?.length });

    if (!email || !password || password.length < 6) {
      console.log('Validation failed');
      return NextResponse.json({ error: 'Invalid email or password (min 6 chars)' }, { status: 400 });
    }

    await connectToDatabase();

    // Check if user already exists
    const lowerEmail = email.toLowerCase();
    const existingUser = await User.findOne({ email: lowerEmail });
    if (existingUser) {
      console.log('User exists:', lowerEmail);
      return NextResponse.json({ error: 'User already exists with this email' }, { status: 409 });
    }

    // Create new admin user (hashing handled by pre-save hook)
    const newUser = new User({
      email: lowerEmail,
      password,
      name: 'Admin',
      phone: '000-000-0000',
      role: 'admin',
      isActive: true,
    });

    console.log('Saving new admin user:', newUser.email);
    await newUser.save();
    console.log('Admin user saved successfully:', newUser._id);

    return NextResponse.json({ 
      success: true, 
      message: 'Admin account created successfully. Please login.' 
    }, { status: 201 });

  } catch (error) {
    console.log('Signup error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

