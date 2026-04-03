import { NextResponse } from 'next/server';

// Helper function to add CORS headers
function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

// Handle OPTIONS request for CORS
export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders() });
}

// Health check endpoint
export async function GET(request) {
  const { pathname } = new URL(request.url);
  
  if (pathname === '/api/health') {
    return NextResponse.json(
      { status: 'ok', message: 'Portfolio API is running' },
      { headers: corsHeaders() }
    );
  }

  // Projects endpoint (in case we want to fetch projects dynamically)
  if (pathname === '/api/projects') {
    const projects = [
      {
        id: 1,
        title: 'Mindful Finance',
        description: 'Redesigning the mobile banking experience to reduce financial anxiety and promote healthier spending habits.',
        tags: ['UX Research', 'Mobile Design', 'Fintech'],
        year: '2024'
      },
      {
        id: 2,
        title: 'Healthcare Connect',
        description: 'A patient-centered telehealth platform that simplifies remote consultations and medical record management.',
        tags: ['Healthcare', 'UX/UI', 'Accessibility'],
        year: '2024'
      },
      {
        id: 3,
        title: 'Sustainable Marketplace',
        description: 'E-commerce platform connecting conscious consumers with eco-friendly brands and transparent supply chains.',
        tags: ['E-commerce', 'Sustainability', 'Product Design'],
        year: '2023'
      },
      {
        id: 4,
        title: 'Learning Pathways',
        description: 'Personalized education platform using adaptive learning to create custom curriculum for each student.',
        tags: ['EdTech', 'AI/ML', 'User Research'],
        year: '2023'
      }
    ];

    return NextResponse.json(
      { projects },
      { headers: corsHeaders() }
    );
  }

  return NextResponse.json(
    { error: 'Not found' },
    { status: 404, headers: corsHeaders() }
  );
}

// Handle POST requests
export async function POST(request) {
  const { pathname } = new URL(request.url);

  // Contact form endpoint
  if (pathname === '/api/contact') {
    try {
      const body = await request.json();
      const { name, email, message } = body;

      if (!name || !email || !message) {
        return NextResponse.json(
          { error: 'Name, email, and message are required' },
          { status: 400, headers: corsHeaders() }
        );
      }

      // In a real app, you would send this to a database or email service
      console.log('Contact form submission:', { name, email, message });

      return NextResponse.json(
        { success: true, message: 'Thank you for your message! I will get back to you soon.' },
        { headers: corsHeaders() }
      );
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid request body' },
        { status: 400, headers: corsHeaders() }
      );
    }
  }

  return NextResponse.json(
    { error: 'Not found' },
    { status: 404, headers: corsHeaders() }
  );
}
