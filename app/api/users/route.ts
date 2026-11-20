import { NextResponse } from 'next/server';
import { getUsers, saveUser, deleteUser, createUserWithPassword, getUserById } from '@/lib/db';
import { hashPassword } from '@/lib/auth';

export async function GET() {
  const users = getUsers();
  // Return users without exposing raw salts
  const sanitized = users.map(({ passwordHash, salt, ...rest }) => rest);
  return NextResponse.json(sanitized);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.email || !body.role) {
      return NextResponse.json({ error: 'Name, email, and role are required' }, { status: 400 });
    }
    const created = createUserWithPassword({
      name: body.name,
      email: body.email,
      role: body.role,
      password: body.password || 'admin123',
      avatar: body.avatar,
    }, "Super Admin");
    const { passwordHash, salt, ...sanitized } = created;
    return NextResponse.json(sanitized, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }
    const existing = getUserById(body.id);
    if (!existing) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    let updated = { ...existing, ...body };

    // If new password is provided, rehash
    if (body.password && body.password.trim().length > 0) {
      const { hash, salt } = hashPassword(body.password.trim());
      updated.passwordHash = hash;
      updated.salt = salt;
    }

    const saved = saveUser(updated, "Super Admin");
    const { passwordHash, salt, ...sanitized } = saved;
    return NextResponse.json(sanitized);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
    deleteUser(id, "Super Admin");
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

