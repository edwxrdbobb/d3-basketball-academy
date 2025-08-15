import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our database
export type Profile = {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  phone?: string
  date_of_birth?: string
  gender?: "male" | "female" | "other"
  address?: string
  emergency_contact_name?: string
  emergency_contact_phone?: string
  role?: "player" | "coach" | "admin"
  created_at: string
  updated_at: string
}

export type Application = {
  id: string
  user_id: string
  player_full_name: string
  player_date_of_birth: string
  player_age: number
  player_gender: "male" | "female"
  player_nationality: string
  parent_full_name: string
  parent_relationship: string
  parent_phone: string
  parent_email: string
  emergency_contact?: string
  has_medical_conditions: boolean
  medical_conditions_details?: string
  allergies?: string
  current_medications?: string
  has_basketball_experience: boolean
  previous_teams?: string
  preferred_position: "guard" | "forward" | "center" | "not_sure"
  age_group: "u10" | "u12" | "u14" | "u16" | "u18"
  skill_level: "beginner" | "intermediate" | "advanced"
  tshirt_size: "xs" | "s" | "m" | "l" | "xl"
  registration_fee: number
  payment_method?: "cash" | "mobile_money" | "bank_transfer"
  payment_date?: string
  receipt_transaction_no?: string
  consent_participation: boolean
  acknowledge_non_refundable: boolean
  agree_rules_policies: boolean
  consent_media_use: boolean
  parent_signature?: string
  signature_date?: string
  status: "pending" | "approved" | "rejected" | "waitlist"
  admin_notes?: string
  created_at: string
  updated_at: string
}
