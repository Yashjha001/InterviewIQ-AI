
// This endpoint must execute at request time,
// not during the Vercel build.
export const dynamic = "force-dynamic";

export async function GET() {
  const backendUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!backendUrl) {
    return Response.json(
      { status: "failed", message: "Backend URL not configured" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      `${backendUrl.replace(/\/$/, "")}/health`,
      {
        method: "GET",
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return Response.json(
        { status: "failed", backendStatus: response.status },
        { status: 502 }
      );
    }

    return Response.json({ status: "pinged" });
  } catch (error) {
    console.error("Backend ping failed:", error);

    return Response.json(
      { status: "failed", message: "Backend unavailable" },
      { status: 503 }
    );
  }
}
