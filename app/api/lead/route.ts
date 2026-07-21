import { NextResponse } from 'next/server';

// In-memory mock lead store for bonus feature
interface LeadEntry {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  teamSize?: string;
  interestDomain?: string;
  submittedAt: string;
}

const mockLeadsStore: LeadEntry[] = [];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, phone, teamSize, interestDomain } = body;

    // Server-side validation
    if (!name || typeof name !== 'string' || name.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Full Name is required.' },
        { status: 400 }
      );
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json(
        { success: false, error: 'A valid Work Email is required.' },
        { status: 400 }
      );
    }

    if (!company || typeof company !== 'string' || company.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Company Name is required.' },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== 'string' || phone.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Phone Number is required.' },
        { status: 400 }
      );
    }

    // Create lead object
    const newLead: LeadEntry = {
      id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: company.trim(),
      phone: phone.trim(),
      teamSize: teamSize || '50-200',
      interestDomain: interestDomain || 'Generative AI & Machine Learning',
      submittedAt: new Date().toISOString(),
    };

    // Store in memory
    mockLeadsStore.push(newLead);
    console.log('[Accredian Lead Capture API] New Enterprise Lead Stored:', newLead);

    return NextResponse.json(
      {
        success: true,
        message: 'Enterprise Lead Captured Successfully!',
        leadId: newLead.id,
        totalLeadsCount: mockLeadsStore.length,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[Accredian Lead Capture API] Submission Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal Server Error while capturing lead.' },
      { status: 500 }
    );
  }
}

// Optional GET handler to view captured leads in development
export async function GET() {
  return NextResponse.json({
    success: true,
    totalLeads: mockLeadsStore.length,
    leads: mockLeadsStore,
  });
}
