/*

    Methods here:
    - POST
    - GET (ALL)

*/

import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const {
        first_name,
        last_name,
        age
    } = await req.json();

    // For debugging only
    console.log(first_name);
    console.log(last_name);
    console.log(age);

    // Validation
    if (
        !first_name.trim() ||
        !last_name.trim() ||
        age === undefined || age === null
    ) return NextResponse.json({
        message: "All fields are required"
    }, {
        status: 400
    });

    try {
        await pool.query(`
            INSERT INTO users (first_name, last_name, age)
            VALUES ($1, $2, $3)
        `, [first_name, last_name, age]);
        console.log("Inserted to table successfully!");
    } catch (e: unknown) {
        console.error(`Failed to insert: ${String(e)}`);
        return NextResponse.json({
            message: `Failed to add user: ${String(e)}`
        }, {
            status: 500
        });
    }

    return NextResponse.json({
        message: "User successfully created!"
    }, {
        status: 200
    });
}

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT id, first_name, last_name, age
      FROM users
      ORDER BY id ASC
    `);

    return NextResponse.json({
      users: result.rows
    }, { status: 200 });

  } catch (e: unknown) {
    console.error(`Failed to fetch users: ${String(e)}`);

    return NextResponse.json({
      message: "Failed to fetch users"
    }, { status: 500 });
  }
}