import {NextResponse} from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  const filePath = path.join(process.cwd(), 'public', 'index.html');
  try {
    const html = fs.readFileSync(filePath, 'utf8');
    return new NextResponse(html, {
      headers: {
        'Content-Type': 'text/html',
      },
    });
  } catch (err) {
    return new NextResponse(
      "Iyangar's Bakery static site is loading or being created. Please refresh in a moment.",
      {
        headers: {
          'Content-Type': 'text/plain',
        },
      }
    );
  }
}
