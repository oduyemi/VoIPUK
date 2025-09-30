import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Example data or fetch logic from your PBX backend
    const sampleCalls = [
      { id: 1, caller: "+2348012345678", receiver: "+2348098765432", duration: "00:02:15" },
      { id: 2, caller: "+2348055555555", receiver: "+2348066666666", duration: "00:01:00" },
    ];

    return NextResponse.json({ success: true, data: sampleCalls });
  } catch (error) {
    console.error("GET /api/pbx-calls error:", error);
    return new NextResponse("Failed to fetch PBX call data", { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("Received POST data:", body);
    return NextResponse.json({ success: true, message: "Call data received", data: body });
  } catch (error) {
    console.error("POST /api/pbx-calls error:", error);
    return new NextResponse("Invalid request payload", { status: 400 });
  }
}
