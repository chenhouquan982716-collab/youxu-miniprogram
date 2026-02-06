import { NextResponse } from 'next/server';
import { Pool } from '@neondatabase/serverless';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, notes, date, time } = body;

    // Basic validation
    if (!name || !phone || !date || !time) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    
    // Insert into database
    // Note: 'date' comes as a string from JSON, ensuring it's formatted correctly for SQL date
    // If date is an ISO string, we might need to truncate it or ensure it parses to a DATE type
    const sql = `
      INSERT INTO public.bookings (name, phone, notes, booking_date, booking_time)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id
    `;
    
    const values = [name, phone, notes || '', date, time];
    
    const result = await pool.query(sql, values);
    await pool.end();

    return NextResponse.json({ 
      success: true, 
      id: result.rows[0].id 
    });

  } catch (error) {
    console.error('Booking error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');
    const mode = searchParams.get('mode'); // 'history' or undefined

    const pool = new Pool({ connectionString: process.env.DATABASE_URL });

    if (mode === 'history') {
      // Fetch recent bookings
      const sql = `
        SELECT id, name, phone, booking_date, booking_time, created_at
        FROM public.bookings 
        ORDER BY booking_date ASC, booking_time ASC
        LIMIT 10
      `;
      const result = await pool.query(sql);
      await pool.end();
      
      return NextResponse.json({
        bookings: result.rows
      });
    }

    if (!date) {
      await pool.end();
      return NextResponse.json(
        { error: 'Date parameter is required' },
        { status: 400 }
      );
    }
    
    // Query booked slots for the specific date
    const sql = `
      SELECT booking_time 
      FROM public.bookings 
      WHERE booking_date = $1
      ORDER BY booking_time ASC
    `;
    
    const result = await pool.query(sql, [date]);
    await pool.end();

    const bookedSlots = result.rows.map(row => row.booking_time);

    return NextResponse.json({ 
      bookedSlots 
    });

  } catch (error) {
    console.error('Fetch bookings error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');
    const time = searchParams.get('time');

    if (!date || !time) {
      return NextResponse.json(
        { error: 'Date and time are required' },
        { status: 400 }
      );
    }

    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    
    // Delete booking
    const sql = `
      DELETE FROM public.bookings 
      WHERE booking_date = $1 AND booking_time = $2
    `;
    
    await pool.query(sql, [date, time]);
    await pool.end();

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Delete booking error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
