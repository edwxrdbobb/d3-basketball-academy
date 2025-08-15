-- D3 Basketball Academy Enhanced Database Schema with Authentication
-- Run this SQL in your Supabase SQL editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  date_of_birth DATE,
  gender TEXT CHECK (gender IN ('male', 'female', 'other')),
  address TEXT,
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  role TEXT DEFAULT 'player' CHECK (role IN ('player', 'coach', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  PRIMARY KEY (id)
);

-- Create applications table for academy applications
CREATE TABLE IF NOT EXISTS applications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Player Information
  player_full_name TEXT NOT NULL,
  player_date_of_birth DATE NOT NULL,
  player_age INTEGER NOT NULL,
  player_gender TEXT NOT NULL CHECK (player_gender IN ('male', 'female')),
  player_nationality TEXT NOT NULL,
  
  -- Parent/Guardian Information
  parent_full_name TEXT NOT NULL,
  parent_relationship TEXT NOT NULL,
  parent_phone TEXT NOT NULL,
  parent_email TEXT NOT NULL,
  emergency_contact TEXT,
  
  -- Medical Information
  has_medical_conditions BOOLEAN DEFAULT false,
  medical_conditions_details TEXT,
  allergies TEXT,
  current_medications TEXT,
  
  -- Basketball Background
  has_basketball_experience BOOLEAN DEFAULT false,
  previous_teams TEXT,
  preferred_position TEXT CHECK (preferred_position IN ('guard', 'forward', 'center', 'not_sure')),
  
  -- Program Enrollment
  age_group TEXT NOT NULL CHECK (age_group IN ('u10', 'u12', 'u14', 'u16', 'u18')),
  skill_level TEXT NOT NULL CHECK (skill_level IN ('beginner', 'intermediate', 'advanced')),
  tshirt_size TEXT NOT NULL CHECK (tshirt_size IN ('xs', 's', 'm', 'l', 'xl')),
  
  -- Payment Information
  registration_fee DECIMAL(10,2) DEFAULT 5000.00,
  payment_method TEXT CHECK (payment_method IN ('cash', 'mobile_money', 'bank_transfer')),
  payment_date DATE,
  receipt_transaction_no TEXT,
  
  -- Consent & Agreement
  consent_participation BOOLEAN DEFAULT false,
  acknowledge_non_refundable BOOLEAN DEFAULT false,
  agree_rules_policies BOOLEAN DEFAULT false,
  consent_media_use BOOLEAN DEFAULT false,
  parent_signature TEXT,
  signature_date DATE,
  
  -- Application Status
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'waitlist')),
  admin_notes TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create programs table
CREATE TABLE IF NOT EXISTS programs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  age_group TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  duration_months INTEGER DEFAULT 1,
  max_participants INTEGER DEFAULT 20,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create user_programs table (many-to-many relationship)
CREATE TABLE IF NOT EXISTS user_programs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  program_id UUID REFERENCES programs(id) ON DELETE CASCADE,
  enrollment_date DATE DEFAULT CURRENT_DATE,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'completed', 'pending')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(user_id, program_id)
);

-- Create health_records table
CREATE TABLE IF NOT EXISTS health_records (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  height_cm DECIMAL(5,2),
  weight_kg DECIMAL(5,2),
  blood_type TEXT,
  allergies TEXT,
  medications TEXT,
  medical_conditions TEXT,
  doctor_name TEXT,
  doctor_phone TEXT,
  insurance_provider TEXT,
  insurance_policy_number TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create availability table
CREATE TABLE IF NOT EXISTS availability (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6), -- 0 = Sunday, 6 = Saturday
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create training_sessions table
CREATE TABLE IF NOT EXISTS training_sessions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  program_id UUID REFERENCES programs(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  session_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  location TEXT,
  max_participants INTEGER DEFAULT 20,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create session_attendance table
CREATE TABLE IF NOT EXISTS session_attendance (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  session_id UUID REFERENCES training_sessions(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'present' CHECK (status IN ('present', 'absent', 'late', 'excused')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(session_id, user_id)
);

-- Create player_stats table
CREATE TABLE IF NOT EXISTS player_stats (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  session_id UUID REFERENCES training_sessions(id) ON DELETE CASCADE,
  points INTEGER DEFAULT 0,
  rebounds INTEGER DEFAULT 0,
  assists INTEGER DEFAULT 0,
  steals INTEGER DEFAULT 0,
  blocks INTEGER DEFAULT 0,
  turnovers INTEGER DEFAULT 0,
  minutes_played INTEGER DEFAULT 0,
  field_goals_made INTEGER DEFAULT 0,
  field_goals_attempted INTEGER DEFAULT 0,
  three_pointers_made INTEGER DEFAULT 0,
  three_pointers_attempted INTEGER DEFAULT 0,
  free_throws_made INTEGER DEFAULT 0,
  free_throws_attempted INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create coach_feedback table
CREATE TABLE IF NOT EXISTS coach_feedback (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  coach_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  session_id UUID REFERENCES training_sessions(id) ON DELETE CASCADE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  technical_skills TEXT,
  physical_condition TEXT,
  teamwork TEXT,
  attitude TEXT,
  areas_for_improvement TEXT,
  goals_for_next_session TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create academic_records table
CREATE TABLE IF NOT EXISTS academic_records (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  school_name TEXT,
  grade_level TEXT,
  gpa DECIMAL(3,2),
  subjects JSONB, -- Store subject grades as JSON
  term TEXT,
  year INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create media_gallery table
CREATE TABLE IF NOT EXISTS media_gallery (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  session_id UUID REFERENCES training_sessions(id) ON DELETE CASCADE,
  file_url TEXT NOT NULL,
  file_type TEXT NOT NULL CHECK (file_type IN ('image', 'video')),
  title TEXT,
  description TEXT,
  is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Insert default programs
INSERT INTO programs (name, description, age_group, price) VALUES
('Mini Ballers', 'Foundation skills and fun introduction to basketball fundamentals', '6-9', 50.00),
('Junior League', 'Skill development and competitive play with structured training', '10-14', 75.00),
('Senior Development', 'Advanced training and scholarship preparation for serious athletes', '15-18', 100.00),
('Elite Program', 'Professional-level training for elite athletes and future pros', '18-21', 150.00),
('Gym Access', 'Modern gym, court, and pool facilities for comprehensive training', 'All Ages', 30.00),
('Coaches Clinic', 'Training program for aspiring coaches and volunteers', 'Coaches', 80.00);

-- Row Level Security (RLS) policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE player_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE coach_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE academic_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_gallery ENABLE ROW LEVEL SECURITY;

-- Create policies for profiles
CREATE POLICY "Users can view their own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Create policies for applications
CREATE POLICY "Users can view their own applications" ON applications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own applications" ON applications FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own applications" ON applications FOR UPDATE USING (auth.uid() = user_id);

-- Create policies for health_records
CREATE POLICY "Users can view their own health records" ON health_records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own health records" ON health_records FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own health records" ON health_records FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create policies for availability
CREATE POLICY "Users can view their own availability" ON availability FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own availability" ON availability FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own availability" ON availability FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create policies for user_programs
CREATE POLICY "Users can view their own program enrollments" ON user_programs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own program enrollments" ON user_programs FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create policies for session_attendance
CREATE POLICY "Users can view their own attendance" ON session_attendance FOR SELECT USING (auth.uid() = user_id);

-- Create policies for player_stats
CREATE POLICY "Users can view their own stats" ON player_stats FOR SELECT USING (auth.uid() = user_id);

-- Create policies for coach_feedback
CREATE POLICY "Users can view their own feedback" ON coach_feedback FOR SELECT USING (auth.uid() = user_id);

-- Create policies for academic_records
CREATE POLICY "Users can view their own academic records" ON academic_records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own academic records" ON academic_records FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own academic records" ON academic_records FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create policies for media_gallery
CREATE POLICY "Users can view their own media" ON media_gallery FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view public media" ON media_gallery FOR SELECT USING (is_public = true);
CREATE POLICY "Users can insert their own media" ON media_gallery FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Allow public read access to programs and training_sessions
CREATE POLICY "Everyone can view programs" ON programs FOR SELECT USING (true);
CREATE POLICY "Everyone can view training sessions" ON training_sessions FOR SELECT USING (true);

-- Create functions for automatic timestamp updates
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_applications_updated_at BEFORE UPDATE ON applications
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_health_records_updated_at BEFORE UPDATE ON health_records
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_availability_updated_at BEFORE UPDATE ON availability
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_programs_updated_at BEFORE UPDATE ON programs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_training_sessions_updated_at BEFORE UPDATE ON training_sessions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_player_stats_updated_at BEFORE UPDATE ON player_stats
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_coach_feedback_updated_at BEFORE UPDATE ON coach_feedback
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_academic_records_updated_at BEFORE UPDATE ON academic_records
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger the function every time a user is created
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
