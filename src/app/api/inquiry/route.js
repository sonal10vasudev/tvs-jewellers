import { NextResponse } from 'next/server';

// In-memory store for inquiries (resets on server restart; for demo purposes)
const inquiries = [];

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, message, contactMethod } = body;

    // Basic validation
    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: 'Name, phone, and message are required.' },
        { status: 400 }
      );
    }

    const inquiry = {
      id: Date.now(),
      name,
      email: email || '',
      phone,
      message,
      contactMethod: contactMethod || 'whatsapp',
      createdAt: new Date().toISOString(),
    };

    inquiries.push(inquiry);
    console.log('New inquiry received:', inquiry);

    return NextResponse.json({
      success: true,
      message: 'Inquiry received successfully. We will contact you within 24 hours.',
      inquiryId: inquiry.id,
    });
  } catch (err) {
    return NextResponse.json(
      { error: 'Invalid request body.' },
      { status: 400 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    total: inquiries.length,
    inquiries,
  });
}
