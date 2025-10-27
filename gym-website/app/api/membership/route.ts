import { NextRequest, NextResponse } from 'next/server';
import { MembershipInquiry } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: MembershipInquiry = await request.json();

    // Validate required fields
    if (!body.name || !body.email || !body.phone || !body.plan) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Validate plan
    const validPlans = ['Basic', 'Pro', 'Elite'];
    if (!validPlans.includes(body.plan)) {
      return NextResponse.json(
        { error: 'Invalid membership plan' },
        { status: 400 }
      );
    }

    // In a real application, you would:
    // 1. Save to database
    // 2. Process payment
    // 3. Send confirmation email
    // 4. Create member account
    
    console.log('Membership inquiry:', body);

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(
      {
        success: true,
        message: `Thank you for choosing the ${body.plan} plan! We'll contact you shortly to complete your registration.`,
        data: {
          name: body.name,
          email: body.email,
          plan: body.plan,
          inquiryId: `INQ-${Date.now()}`,
          submittedAt: new Date().toISOString(),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Membership inquiry error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
