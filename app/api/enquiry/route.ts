
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const name = String(data.name || "").trim();
    const phone = String(data.phone || "").trim();
    const email = String(data.email || "").trim();
    const className = String(data.className || "").trim();
    const message = String(data.message || "").trim();

    if (!name || !phone || !className) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      return NextResponse.json(
        { success: false, message: "Enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;

    if (!scriptUrl) {
      throw new Error("Google Script URL is missing.");
    }

    const params = new URLSearchParams({
      name,
      phone,
      email,
      className,
      message,
    });

    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      },
      body: params.toString(),
      redirect: "follow",
      cache: "no-store",
    });

    const responseText = await response.text();

    let result: { success?: boolean; message?: string };

    try {
      result = JSON.parse(responseText);
    } catch {
      console.error("Apps Script response:", responseText);
      throw new Error(
        "Google Apps Script did not return JSON. Check its deployment and permissions."
      );
    }

    if (!response.ok || result.success !== true) {
      throw new Error(result.message || "Google Sheet could not save the enquiry.");
    }

    return NextResponse.json({
      success: true,
      message: "Enquiry saved successfully.",
    });
  } catch (error) {
    console.error("Enquiry API error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to save enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}
