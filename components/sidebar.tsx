"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Home,
  Calendar,
  BarChart3,
  GraduationCap,
  MessageSquare,
  Camera,
  Settings,
  LogOut,
  Star,
  Users,
  Trophy,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  Loader2,
} from "lucide-react"
import Link from "next/link"

export default function Sidebar() {
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [applications, setApplications] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        router.push("/auth")
        return
      }

      setUser(user)

      // Fetch profile
      const { data: profileData } = await supabase.from("profiles").select("*").eq("id", user.id).single()

      setProfile(profileData)

      // Fetch applications
      const { data: applicationsData } = await supabase
        .from("applications")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      setApplications(applicationsData || [])
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background dark:bg-[#070e1d] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-d3-lime" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-500"
      case "pending":
        return "bg-yellow-500"
      case "rejected":
        return "bg-red-500"
      case "waitlist":
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
        <div>
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <Avatar className="w-16 h-16 mx-auto">
                <AvatarImage src={profile?.avatar_url || "/placeholder.svg"} />
                <AvatarFallback className="bg-d3-lime text-black font-bold">
                  {profile?.full_name?.charAt(0) || user.email?.charAt(0) || "U"}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-semibold">{profile?.full_name || "User"}</h2>
                <Badge variant="secondary" className="bg-d3-lime text-black font-bold">
                  Player
                </Badge>
              </div>
              {applications.length > 0 && (
                <div className="bg-white/20 rounded-lg p-2">
                  <p className="text-sm">
                    Application Status:
                    <Badge className={`ml-2 ${getStatusColor(applications[0].status)} text-white`}>
                      {applications[0].status.toUpperCase()}
                    </Badge>
                  </p>
                </div>
              )}
            </div>

            <nav className="space-y-2">
              <Link href="/dashboard" className="flex items-center gap-3 p-3 rounded-lg bg-white/20 text-white">
                <Home className="h-5 w-5" />
                Dashboard
              </Link>
              <Link
                href="/apply"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <FileText className="h-5 w-5" />
                Apply Now
              </Link>
              <Link
                href="/dashboard/schedule"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Calendar className="h-5 w-5" />
                Training Schedule
              </Link>
              <Link
                href="/dashboard/stats"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <BarChart3 className="h-5 w-5" />
                My Stats
              </Link>
              <Link
                href="/dashboard/academic"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <GraduationCap className="h-5 w-5" />
                Academic Tracker
              </Link>
              <Link
                href="/dashboard/feedback"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <MessageSquare className="h-5 w-5" />
                Feedback & Reports
              </Link>
              <Link
                href="/dashboard/gallery"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Camera className="h-5 w-5" />
                Gallery & Media
              </Link>
              <Link
                href="/dashboard/settings"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Settings className="h-5 w-5" />
                Profile Settings
              </Link>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors w-full text-left"
              >
                <LogOut className="h-5 w-5" />
                Logout
              </button>
            </nav>
          </div>
        </div>
  )
}
