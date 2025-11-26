import { NextResponse } from "next/server";
import fs from "fs";

export async function POST(request: Request) {
  const data = await request.json();

  // load existing reservations
  const filePath = "reservations.json";
  let existing = [];

  if (fs.existsSync(filePath)) {
    existing = JSON.parse(fs.readFileSync(filePath, "utf8"));
  }

  // add new reservation
  existing.push({
    date: data.date,
    timeslot: data.timeslot,
    court: data.court,
    createdAt: new Date().toISOString(),
  });

  // save back to file
  fs.writeFileSync(filePath, JSON.stringify(existing, null, 2));

  return NextResponse.json({ status: "success" });
}
