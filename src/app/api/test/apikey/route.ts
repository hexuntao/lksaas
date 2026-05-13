import { getAuth } from "@/lib/auth";

export async function GET(request: Request) {
  const key = request.headers.get("x-api-key");

  if (!key) {
    return Response.json(
      {
        valid: false,
        error: "MISSING_API_KEY",
      },
      { status: 401 },
    );
  }

  const result = await getAuth().api.verifyApiKey({
    body: {
      key,
    },
  });

  if (!result.valid) {
    return Response.json(
      {
        valid: false,
        error: result.error?.code ?? "INVALID_API_KEY",
      },
      { status: 401 },
    );
  }

  return Response.json({
    valid: true,
    keyId: result.key?.id ?? null,
    referenceId: result.key?.referenceId ?? null,
  });
}
