import { NextRequest, NextResponse } from 'next/server';
import { validateAppointmentForm, sanitizeInput } from '@/utils/validation';
import { createEmailService } from '@/services/emailService';
import { SERVICES } from '@/constants';
import { withRateLimit, RATE_LIMIT_CONFIGS } from '@/middleware/rateLimit';
import { withSecurity, DEFAULT_SECURITY_CONFIG } from '@/middleware/security';

async function handleAppointmentSubmission(request: NextRequest, context?: { sanitizedBody?: unknown }): Promise<NextResponse> {
  try {
    const body = (context?.sanitizedBody as Record<string, string> | undefined) || (await request.json());
    
    // Validate form data
    const validation = validateAppointmentForm(body);
    if (!validation.isValid) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Validation failed',
          details: validation.errors 
        },
        { status: 400 }
      );
    }

    // Sanitize input
    const sanitizedData = {
      firstName: sanitizeInput(body.firstName),
      lastName: sanitizeInput(body.lastName),
      email: sanitizeInput(body.email),
      phone: sanitizeInput(body.phone),
      service: sanitizeInput(body.service),
      preferredDate: sanitizeInput(body.preferredDate),
      preferredTime: sanitizeInput(body.preferredTime),
      message: sanitizeInput(body.message || ''),
    };

    // Get service details
    const service = SERVICES.find(s => s.id === sanitizedData.service);
    const serviceTitle = service ? service.title : sanitizedData.service;

    // Notify the clinic by email
    const emailService = createEmailService();
    const emailResult = await emailService.sendContactEmail({
      name: `${sanitizedData.firstName} ${sanitizedData.lastName}`,
      email: sanitizedData.email,
      phone: sanitizedData.phone,
      subject: `Appointment Request: ${serviceTitle}`,
      message: `Service: ${serviceTitle}\nPreferred Date: ${sanitizedData.preferredDate}\nPreferred Time: ${sanitizedData.preferredTime}\n\n${sanitizedData.message || 'No additional message'}`,
    });

    if (!emailResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Failed to send appointment request. Please call us directly at +1 416-261-7246.',
          code: 'EMAIL_SEND_FAILED'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Appointment request submitted successfully! We will contact you shortly to confirm your booking.',
      data: {
        ...sanitizedData,
        serviceTitle,
        fullName: `${sanitizedData.firstName} ${sanitizedData.lastName}`
      }
    });

  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to book appointment. Please try again or call us directly.' 
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const rateLimitMiddleware = withRateLimit(
    async (req: NextRequest) => {
      return withSecurity(handleAppointmentSubmission, DEFAULT_SECURITY_CONFIG)(req);
    },
    RATE_LIMIT_CONFIGS.contactForm
  );

  return rateLimitMiddleware(request);
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}
