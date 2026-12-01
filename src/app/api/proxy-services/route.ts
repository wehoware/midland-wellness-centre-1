import { NextResponse } from "next/server";
import { fetchServices } from "@/lib/api";
import { getLocalServices } from "@/lib/localServices";

export async function GET() {
  try {
    const response = await fetchServices({ limit: 100 });
    if (response.data.length > 0) return NextResponse.json(response);
  } catch (err) {
  }
  const data = getLocalServices();
  return NextResponse.json(
    { data, pagination: { totalItems: data.length, page: 1, limit: 100, totalPages: 1 } },
    { status: 200 }
  );
}
