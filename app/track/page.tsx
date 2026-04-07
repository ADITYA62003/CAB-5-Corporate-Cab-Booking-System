"use client"

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Car, Package, User, Phone, Shield } from 'lucide-react';
import Image from 'next/image';

interface Booking {
  trackingCode: string;
  status: string;
  pickupLocation: string;
  dropoffLocation: string;
  phoneNumber: string;
  serviceType: string;
  driverId?: any;
  updatedAt: string;
}

export default function TrackPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [trackingCode, setTrackingCode] = useState(searchParams.get('code') || '');
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (trackingCode) {
      fetchBooking();
    }
  }, [trackingCode]);

  const fetchBooking = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/bookings/${trackingCode}`);
      if (res.ok) {
        const data = await res.json();
        setBooking(data);
      } else {
        setError('Booking not found');
      }
    } catch (err) {
      setError('Failed to fetch booking');
    } finally {
      setLoading(false);
    }
  };

  const handleManualTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingCode) fetchBooking();
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Shield className="h-8 w-8 text-blue-600" />
              Track Your Booking
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {error ? (
              <div className="text-center py-12">
                <div className="text-red-500 mb-4">Booking not found</div>
                <form onSubmit={handleManualTrack} className="space-y-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter tracking code"
                      value={trackingCode}
                      onChange={(e) => setTrackingCode(e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                      Track
                    </Button>
                  </div>
                </form>
              </div>
            ) : booking ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center gap-3">
                    {booking.serviceType === 'ride' ? (
                      <Car className="h-12 w-12 text-green-600" />
                    ) : (
                      <Package className="h-12 w-12 text-green-600" />
                    )}
                    <div>
                      <div className="font-bold text-xl text-green-800">Tracking Code: {booking.trackingCode}</div>
                      <div className="text-sm text-green-700">
                        Status: <span className="font-semibold capitalize">{booking.status}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    Updated {new Date(booking.updatedAt).toLocaleString()}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <div className="font-semibold mb-2 flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Pickup
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">{booking.pickupLocation}</div>
                  </div>
                  <div>
                    <div className="font-semibold mb-2 flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Destination
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">{booking.dropoffLocation}</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-blue-600" />
                    <span>{booking.phoneNumber}</span>
                  </div>
                  {booking.driverId && (
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="font-semibold flex items-center gap-2 mb-1">
                        <User className="h-4 w-4" />
                        Assigned Driver
                      </div>
                      <div>{booking.driverId.name || 'Driver assigned'}</div>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 pt-6">
                  <Button className="flex-1" onClick={() => router.push('/')}>
                    New Booking
                  </Button>
                  <Button variant="outline" onClick={fetchBooking}>
                    Refresh
                  </Button>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
