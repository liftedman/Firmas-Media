import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    email?: string;
    organization?: string;
    service?: string;
    message?: string;
  };

  if (!body.name || !body.email || !body.service || !body.message) {
    return NextResponse.json(
      { message: "Please complete the required form fields." },
      { status: 400 },
    );
  }

  console.log("Firmas contact enquiry:", {
    name: body.name,
    email: body.email,
    organization: body.organization || "Not provided",
    service: body.service,
    message: body.message,
    submittedAt: new Date().toISOString(),
  });

  return NextResponse.json({
    message: "Thanks for reaching out. Your enquiry has been received.",
  });
}
