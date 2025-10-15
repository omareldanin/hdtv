import { NextRequest, NextResponse } from 'next/server';
import { directus } from '@/lib/directus';
import { refresh } from '@directus/sdk';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { refresh_token } = body;

    if (!refresh_token) {
      return NextResponse.json(
        { error: 'Refresh token is required' },
        { status: 400 }
      );
    }

    // Refresh the token using Directus SDK
    const authResult = await directus.request(
      refresh('json', refresh_token)
    );

    // Set proper expiration time (24 hours from now)
    const expiresInMs = Date.now() + (24 * 60 * 60 * 1000);

    console.log('Token refresh successful, expiration set to:', {
      expires: expiresInMs,
      expiresDate: new Date(expiresInMs).toISOString(),
      hoursFromNow: 24
    });

    return NextResponse.json(
      {
        message: 'Token refresh successful',
        access_token: authResult.access_token,
        refresh_token: authResult.refresh_token,
        expires: expiresInMs,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Token refresh error:', error);
    
    // Handle Directus refresh errors
    if (error?.errors?.[0]?.extensions?.code === 'INVALID_TOKEN') {
      return NextResponse.json(
        { error: 'Invalid refresh token' },
        { status: 401 }
      );
    }
    
    return NextResponse.json(
      { error: 'Token refresh failed' },
      { status: 500 }
    );
  }
}