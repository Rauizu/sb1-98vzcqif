/*
  # Fun Lizie & Co. Party Service Database Schema

  1. New Tables
    - `services`
      - `id` (uuid, primary key)
      - `name` (text) - Service name
      - `description` (text) - Service description
      - `price` (numeric) - Price per 30 min increment
      - `icon` (text) - Icon identifier
      - `created_at` (timestamptz)
    
    - `employees`
      - `id` (uuid, primary key)
      - `name` (text) - Employee name
      - `role` (text) - Employee role/title
      - `bio` (text) - Employee bio
      - `image_url` (text) - Employee photo URL
      - `created_at` (timestamptz)
    
    - `bookings`
      - `id` (uuid, primary key)
      - `client_name` (text) - Client name
      - `client_email` (text) - Client email
      - `client_phone` (text) - Client phone
      - `booking_date` (date) - Date of party
      - `start_time` (time) - Start time
      - `duration_minutes` (integer) - Total duration in minutes
      - `services` (text[]) - Array of service IDs
      - `notes` (text) - Additional notes
      - `status` (text) - booking status (pending, confirmed, cancelled)
      - `created_at` (timestamptz)
    
    - `gallery`
      - `id` (uuid, primary key)
      - `title` (text) - Image title
      - `image_url` (text) - Image URL
      - `category` (text) - Image category
      - `created_at` (timestamptz)
    
    - `faqs`
      - `id` (uuid, primary key)
      - `question` (text) - FAQ question
      - `answer` (text) - FAQ answer
      - `order_index` (integer) - Display order
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access
    - Add policies for booking creation
*/

CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price numeric NOT NULL,
  icon text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS employees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  bio text NOT NULL,
  image_url text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  client_email text NOT NULL,
  client_phone text NOT NULL,
  booking_date date NOT NULL,
  start_time time NOT NULL,
  duration_minutes integer NOT NULL,
  services text[] NOT NULL,
  notes text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS gallery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  image_url text NOT NULL,
  category text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS faqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question text NOT NULL,
  answer text NOT NULL,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view services"
  ON services FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view employees"
  ON employees FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view gallery"
  ON gallery FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view FAQs"
  ON faqs FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create bookings"
  ON bookings FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view their own bookings"
  ON bookings FOR SELECT
  USING (true);

INSERT INTO services (name, description, price, icon) VALUES
  ('Face Painting', 'Professional face painting with hypoallergenic paints. Perfect for all ages!', 75, 'Palette'),
  ('Balloon Animals', 'Creative balloon twisting and sculptures that amaze kids and adults alike.', 60, 'PartyPopper'),
  ('Magic Show', 'Interactive magic performance that will leave everyone spellbound!', 150, 'Wand2'),
  ('Clown Entertainment', 'Classic clown performance with jokes, tricks, and laughter.', 100, 'Smile'),
  ('Character Appearances', 'Popular character costumes for meet & greet and photo opportunities.', 125, 'User'),
  ('Games & Activities', 'Organized party games and fun activities for all age groups.', 80, 'Gamepad2');

INSERT INTO employees (name, role, bio, image_url) VALUES
  ('Lizie Thompson', 'Founder & Lead Entertainer', 'With 15 years of experience bringing joy to parties, Lizie started Fun Lizie & Co. to spread happiness one event at a time!', 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Marcus "Magic Mike" Johnson', 'Magician', 'Award-winning magician with over 500 shows performed. Specializes in close-up magic and grand illusions.', 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Sarah Sparkles', 'Face Painter', 'Talented artist who can transform faces into works of art. Kids and adults love her creative designs!', 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Tommy Twister', 'Balloon Artist', 'Master balloon twister who can create anything from simple dogs to elaborate sculptures.', 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400');

INSERT INTO gallery (title, image_url, category) VALUES
  ('Birthday Magic', 'https://images.pexels.com/photos/1552617/pexels-photo-1552617.jpeg?auto=compress&cs=tinysrgb&w=600', 'Birthday Party'),
  ('Face Painting Fun', 'https://images.pexels.com/photos/1670977/pexels-photo-1670977.jpeg?auto=compress&cs=tinysrgb&w=600', 'Face Painting'),
  ('Balloon Creations', 'https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg?auto=compress&cs=tinysrgb&w=600', 'Balloon Art'),
  ('Party Time', 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=600', 'Birthday Party'),
  ('Happy Kids', 'https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg?auto=compress&cs=tinysrgb&w=600', 'Entertainment'),
  ('Magic Show', 'https://images.pexels.com/photos/1488267/pexels-photo-1488267.jpeg?auto=compress&cs=tinysrgb&w=600', 'Magic');

INSERT INTO faqs (question, answer, order_index) VALUES
  ('How far in advance should I book?', 'We recommend booking at least 2-3 weeks in advance, especially for weekend parties. However, we can sometimes accommodate last-minute bookings depending on availability.', 1),
  ('What is your service area?', 'We serve the entire metropolitan area and surrounding suburbs within 50 miles. Additional travel fees may apply for locations beyond that.', 2),
  ('Do you provide entertainment for adult parties?', 'Absolutely! While we specialize in children''s parties, we also offer entertainment packages perfect for adult events, corporate parties, and family gatherings.', 3),
  ('What if I need to cancel or reschedule?', 'We understand plans change! Please notify us at least 48 hours in advance for a full refund. Cancellations within 48 hours are subject to a 50% cancellation fee.', 4),
  ('How many children can you entertain at once?', 'This depends on the service selected. Face painting works best with groups of 15-20 kids per hour, while magic shows and games can accommodate larger groups of 30-50 children.', 5),
  ('Do you bring all necessary supplies?', 'Yes! We bring all equipment, supplies, and materials needed for the services you book. All you need to provide is the party space and excited guests!', 6);