import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendEmail } from '@/lib/email';
import { z } from 'zod';

const createRequestSchema = z.object({
    fullName: z.string().min(2, 'Full name is required'),
    email: z.string().email('Invalid email address'),
    company: z.string().optional(),
    serviceType: z.string().min(1, 'Service type is required'),
    budget: z.string().min(1, 'Budget is required'),
    timeline: z.string().min(1, 'Timeline is required'),
    description: z.string().min(10, 'Description must be at least 10 characters long'),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // 1. Validate Input
        const validatedData = createRequestSchema.parse(body);

        // 2. Save to Database
        const serviceRequest = await prisma.serviceRequest.create({
            data: {
                ...validatedData
            }
        });

        // 3. Send Emails
        const adminEmailHtml = `
      <h2>New Service Request (Portfolio)</h2>
      <p><strong>Name:</strong> ${serviceRequest.fullName}</p>
      <p><strong>Email:</strong> ${serviceRequest.email}</p>
      <p><strong>Company:</strong> ${serviceRequest.company || 'N/A'}</p>
      <p><strong>Service Type:</strong> ${serviceRequest.serviceType}</p>
      <p><strong>Budget:</strong> ${serviceRequest.budget}</p>
      <p><strong>Timeline:</strong> ${serviceRequest.timeline}</p>
      <p><strong>Description:</strong> ${serviceRequest.description}</p>
    `;

        const clientEmailHtml = `
      <h2>Hello ${serviceRequest.fullName},</h2>
      <p>Thank you for reaching out! We have received your service request for <strong>${serviceRequest.serviceType}</strong>.</p>
      <p>I will review your requirements and get back to you shortly.</p>
      <br>
      <p>Best Regards,</p>
      <p>Abhishek Sharma</p>
    `;

        // Notify Admin (You)
        await sendEmail({
            to: process.env.ADMIN_EMAIL || 'admin@example.com',
            subject: `New Lead: ${serviceRequest.serviceType} from ${serviceRequest.fullName}`,
            html: adminEmailHtml,
        });

        // Notify Client
        await sendEmail({
            to: serviceRequest.email,
            subject: 'Request Received - Abhishek Sharma',
            html: clientEmailHtml,
        });

        return NextResponse.json(
            { success: true, message: 'Request submitted successfully', data: serviceRequest },
            { status: 201 }
        );
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { success: false, message: 'Validation failed', errors: (error as any).errors },
                { status: 400 }
            );
        }
        console.error("[POST /api/contact]", error);
        return NextResponse.json(
            { success: false, message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
