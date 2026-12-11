import { NextResponse } from 'next/server';

// Retired source: keep legacy clients from receiving cached syndicated content.
export async function GET() {
  return NextResponse.json([], {
    status: 410,
    headers: { 'Cache-Control': 'no-store' },
  });
}
