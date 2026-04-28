/*

    Methods here:
    - PATCH
    - DELETE

*/
import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();

  const fields: string[] = [];
  const values: any[] = [];

  let index = 1;

  if (body.first_name !== undefined) {
    fields.push(`first_name = $${index++}`);
    values.push(body.first_name);
  }

  if (body.last_name !== undefined) {
    fields.push(`last_name = $${index++}`);
    values.push(body.last_name);
  }

  if (body.age !== undefined) {
    fields.push(`age = $${index++}`);
    values.push(body.age);
  }

  if (fields.length === 0) {
    return NextResponse.json(
      { message: "No fields provided to update" },
      { status: 400 }
    );
  }

  values.push(id);

  try {
    await pool.query(
      `
      UPDATE users
      SET ${fields.join(", ")}
      WHERE id = $${index}
      `,
      values
    );

    return NextResponse.json({ message: "User updated" });
  } catch (e) {
    return NextResponse.json({ message: "Update failed" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    await pool.query(`DELETE FROM users WHERE id = $1`, [id]);

    return NextResponse.json({ message: "User deleted" });
  } catch (e) {
    return NextResponse.json({ message: "Delete failed" }, { status: 500 });
  }
}