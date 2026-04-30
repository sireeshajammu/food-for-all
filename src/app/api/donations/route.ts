import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || "AVAILABLE";

  const donations = await prisma.donation.findMany({
    where: { status: status as any },
    include: { donor: { select: { name: true, email: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ donations });
}

export async function POST(req: NextRequest) {
  const session = await getServerSession();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { title, description, quantity, unit, expiresAt, pickupStart, pickupEnd, address, latitude, longitude } = body;

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  const donation = await prisma.donation.create({
    data: {
      title, description, quantity, unit,
      expiresAt: new Date(expiresAt),
      pickupStart: new Date(pickupStart),
      pickupEnd: new Date(pickupEnd),
      address, latitude, longitude,
      donorId: user.id,
    },
  });

  return NextResponse.json({ donation }, { status: 201 });
}
