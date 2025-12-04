/*
  # Create Tasks Management System

  1. New Tables
    - `tasks`
      - `id` (uuid, primary key) - Unique identifier for each task
      - `title` (text) - Task title
      - `description` (text) - Task description
      - `status` (text) - Task status: 'todo', 'inProgress', or 'done'
      - `priority` (text) - Task priority: 'low', 'medium', or 'high'
      - `assignee` (text) - Name of the person assigned to the task
      - `due_date` (date) - Task due date
      - `created_at` (timestamptz) - Timestamp when task was created
      - `updated_at` (timestamptz) - Timestamp when task was last updated

  2. Security
    - Enable RLS on `tasks` table
    - Add policy for public access (for demo purposes, in production you'd restrict this)
*/

CREATE TABLE IF NOT EXISTS tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  status text NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'inProgress', 'done')),
  priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  assignee text NOT NULL,
  due_date date NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to tasks"
  ON tasks
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert access to tasks"
  ON tasks
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update access to tasks"
  ON tasks
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete access to tasks"
  ON tasks
  FOR DELETE
  TO anon
  USING (true);

-- Create an index on status for faster filtering
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);

-- Create an index on due_date for faster date-based queries
CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON tasks(due_date);
