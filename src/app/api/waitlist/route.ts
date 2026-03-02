import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { email } = await req.json();

        if (!email || !email.includes('@')) {
            return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
        }

        const API_KEY = process.env.BREVO_API_KEY;
        const LIST_ID = process.env.BREVO_LIST_ID;

        if (!API_KEY || !LIST_ID) {
            console.error("Missing Brevo credentials");
            return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
        }

        // Add to Brevo
        const response = await fetch('https://api.brevo.com/v3/contacts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'api-key': API_KEY,
            },
            body: JSON.stringify({
                email: email,
                listIds: [parseInt(LIST_ID)],
                updateEnabled: true // Update contact if they already exist, so it doesn't throw an error
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("Brevo API Error:", data);
            return NextResponse.json({ error: data.message || 'Failed to join waitlist' }, { status: response.status });
        }

        return NextResponse.json({ success: true, message: 'Successfully joined the waitlist!' });
    } catch (error) {
        console.error("Waitlist error:", error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
