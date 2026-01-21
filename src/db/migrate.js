// Database pool import
import pool from "./pool.js"

// Migration function
const migrate = async () => {
  try {
    // Room Types table create
    await pool.query(`
      CREATE TABLE IF NOT EXISTS room_types (
        id SERIAL PRIMARY KEY,
        name TEXT UNIQUE NOT NULL,
        default_capacity INT NOT NULL
      );
    `)

    // Hotels table create
    await pool.query(`
      CREATE TABLE IF NOT EXISTS hotels (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        address TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `)

    // Rooms table create (hotel ke saath relation)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS rooms (
        id SERIAL PRIMARY KEY,
        hotel_id INT REFERENCES hotels(id) ON DELETE CASCADE,
        room_number TEXT NOT NULL,
        room_type_id INT REFERENCES room_types(id),
        capacity INT NOT NULL,
        price NUMERIC(10,2) NOT NULL,
        UNIQUE (hotel_id, room_number)
      );
    `)

    // Users table create
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT DEFAULT 'USER'
      );
    `)

    // Customers table create (Legacy/Optional)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS customers (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL
      );
    `)

    // Bookings table create
    await pool.query(`
      CREATE TABLE IF NOT EXISTS bookings (
        id SERIAL PRIMARY KEY,
        room_id INT REFERENCES rooms(id),
        user_id INT REFERENCES users(id),
        check_in TIMESTAMP NOT NULL,
        check_out TIMESTAMP NOT NULL,
        guests INT NOT NULL,
        status TEXT DEFAULT 'CONFIRMED',
        CHECK (check_in < check_out)
      );
    `)

    // Index for booking conflict check
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_booking_conflict
      ON bookings (room_id, check_in, check_out)
      WHERE status = 'CONFIRMED';
    `)

    // Migration success log
    console.log("Tables created successfully")
  } catch (err) {
    // Migration error
    console.error("Migration failed:", err)
  } finally {
    // DB connection close
    await pool.end()
  }
}

// Run migration
migrate()
