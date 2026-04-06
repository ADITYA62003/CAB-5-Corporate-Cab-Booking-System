// API utility functions for MongoDB operations

export async function fetchUsers() {
  try {
    const response = await fetch('/api/users');
    if (!response.ok) throw new Error('Failed to fetch users');
    return await response.json();
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
}

export async function fetchDrivers() {
  try {
    const response = await fetch('/api/drivers');
    if (!response.ok) throw new Error('Failed to fetch drivers');
    return await response.json();
  } catch (error) {
    console.error('Error fetching drivers:', error);
    return [];
  }
}

export async function fetchBookings() {
  try {
    const response = await fetch('/api/bookings');
    if (!response.ok) throw new Error('Failed to fetch bookings');
    return await response.json();
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return [];
  }
}

export async function fetchPackages() {
  try {
    const response = await fetch('/api/packages');
    if (!response.ok) throw new Error('Failed to fetch packages');
    return await response.json();
  } catch (error) {
    console.error('Error fetching packages:', error);
    return [];
  }
}

export async function fetchPayments() {
  try {
    const response = await fetch('/api/payments');
    if (!response.ok) throw new Error('Failed to fetch payments');
    return await response.json();
  } catch (error) {
    console.error('Error fetching payments:', error);
    return [];
  }
}

// POST operations
export async function createUser(userData: any) {
  try {
    const response = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    if (!response.ok) throw new Error('Failed to create user');
    return await response.json();
  } catch (error) {
    console.error('Error creating user:', error);
    return null;
  }
}

export async function createDriver(driverData: any) {
  try {
    const response = await fetch('/api/drivers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(driverData),
    });
    if (!response.ok) throw new Error('Failed to create driver');
    return await response.json();
  } catch (error) {
    console.error('Error creating driver:', error);
    return null;
  }
}

export async function createBooking(bookingData: any) {
  try {
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData),
    });
    if (!response.ok) throw new Error('Failed to create booking');
    return await response.json();
  } catch (error) {
    console.error('Error creating booking:', error);
    return null;
  }
}

export async function createPayment(paymentData: any) {
  try {
    const response = await fetch('/api/payments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(paymentData),
    });
    if (!response.ok) throw new Error('Failed to create payment');
    return await response.json();
  } catch (error) {
    console.error('Error creating payment:', error);
    return null;
  }
}

// UPDATE operations
export async function updateUser(id: string, userData: any) {
  try {
    const response = await fetch(`/api/users?id=${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    if (!response.ok) throw new Error('Failed to update user');
    return await response.json();
  } catch (error) {
    console.error('Error updating user:', error);
    return null;
  }
}

export async function updateDriver(id: string, driverData: any) {
  try {
    const response = await fetch(`/api/drivers?id=${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(driverData),
    });
    if (!response.ok) throw new Error('Failed to update driver');
    return await response.json();
  } catch (error) {
    console.error('Error updating driver:', error);
    return null;
  }
}

export async function updateBooking(id: string, bookingData: any) {
  try {
    const response = await fetch(`/api/bookings?id=${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData),
    });
    if (!response.ok) throw new Error('Failed to update booking');
    return await response.json();
  } catch (error) {
    console.error('Error updating booking:', error);
    return null;
  }
}

// DELETE operations
export async function deleteUser(id: string) {
  try {
    const response = await fetch(`/api/users?id=${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete user');
    return await response.json();
  } catch (error) {
    console.error('Error deleting user:', error);
    return null;
  }
}

export async function deleteDriver(id: string) {
  try {
    const response = await fetch(`/api/drivers?id=${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete driver');
    return await response.json();
  } catch (error) {
    console.error('Error deleting driver:', error);
    return null;
  }
}

export async function deleteBooking(id: string) {
  try {
    const response = await fetch(`/api/bookings?id=${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete booking');
    return await response.json();
  } catch (error) {
    console.error('Error deleting booking:', error);
    return null;
  }
}
