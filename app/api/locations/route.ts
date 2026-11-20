import { NextRequest, NextResponse } from 'next/server';
import { getLocations, saveLocation, deleteLocation, getLocationById } from '@/lib/db';
import { CompanyLocation } from '@/lib/types';

export async function GET() {
  const locations = getLocations();
  return NextResponse.json(locations);
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    if (!data.name || !data.address || data.latitude == null || data.longitude == null) {
      return NextResponse.json({ error: 'Name, address, latitude, and longitude are required' }, { status: 400 });
    }

    const newLocation: CompanyLocation = {
      id: `loc-${Date.now()}`,
      name: data.name,
      isHeadquarters: !!data.isHeadquarters,
      address: data.address,
      city: data.city || 'Addis Ababa',
      country: data.country || 'Ethiopia',
      latitude: parseFloat(data.latitude),
      longitude: parseFloat(data.longitude),
      phone: data.phone || '',
      email: data.email || '',
      workingHours: data.workingHours || 'Monday - Friday: 08:00 AM - 05:00 PM',
    };

    saveLocation(newLocation);
    return NextResponse.json(newLocation, { status: 201 });
  } catch (err: any) {
    console.error('Error creating location:', err);
    return NextResponse.json({ error: 'Failed to create branch location' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const data = await req.json();
    if (!data.id) {
      return NextResponse.json({ error: 'Location ID required' }, { status: 400 });
    }

    const existing = getLocationById(data.id);
    if (!existing) {
      return NextResponse.json({ error: 'Location not found' }, { status: 404 });
    }

    const updated: CompanyLocation = {
      ...existing,
      ...data,
      latitude: data.latitude != null ? parseFloat(data.latitude) : existing.latitude,
      longitude: data.longitude != null ? parseFloat(data.longitude) : existing.longitude,
    };

    saveLocation(updated);
    return NextResponse.json(updated);
  } catch (err: any) {
    console.error('Error updating location:', err);
    return NextResponse.json({ error: 'Failed to update branch location' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'Location ID required' }, { status: 400 });
  }

  const success = deleteLocation(id);
  if (success) {
    return NextResponse.json({ success: true });
  } else {
    return NextResponse.json({ error: 'Location not found' }, { status: 404 });
  }
}

