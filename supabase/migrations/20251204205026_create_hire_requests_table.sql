/*
  # Create hire requests table for freelance inquiries

  1. New Tables
    - `hire_requests`
      - `id` (uuid, primary key) - Unique identifier for each request
      - `name` (text) - Client's full name
      - `email` (text) - Client's email address
      - `service` (text) - Type of service requested
      - `budget` (text) - Budget range
      - `timeline` (text) - Desired project timeline
      - `message` (text) - Detailed project description
      - `status` (text) - Request status (new, contacted, in_progress, completed, declined)
      - `created_at` (timestamptz) - Timestamp of request submission

  2. Security
    - Enable RLS on `hire_requests` table
    - Add policy for public users to insert requests (for the contact form)
    - Add policy for authenticated admin to view all requests
*/

CREATE TABLE IF NOT EXISTS hire_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  service text NOT NULL,
  budget text NOT NULL,
  timeline text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'new' NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE hire_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit hire requests"
  ON hire_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all hire requests"
  ON hire_requests
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update hire requests"
  ON hire_requests
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);
