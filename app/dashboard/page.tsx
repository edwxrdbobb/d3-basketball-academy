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

export default function PlayerDashboard() {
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4" />
      case "pending":
        return <Clock className="h-4 w-4" />
      case "rejected":
        return <AlertCircle className="h-4 w-4" />
      case "waitlist":
        return <Users className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  return (
      <>
        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-d3-dark-blue dark:text-d3-lime">
                  Welcome back, {profile?.full_name?.split(" ")[0] || "Player"}!
                </h1>
                <p className="text-gray-600">Here's your D3 Basketball Academy dashboard</p>
              </div>
              <Button asChild className="bg-d3-lime hover:bg-lime-500 text-black font-bold">
                <Link href="/apply">Apply Now</Link>
              </Button>
            </div>

            {/* Application Status */}
            {applications.length > 0 ? (
              <Card className="border-l-4 border-l-d3-lime">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {getStatusIcon(applications[0].status)}
                    Application Status
                  </CardTitle>
                  <CardDescription>Your latest application to D3 Basketball Academy</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Status:</span>
                      <Badge className={`${getStatusColor(applications[0].status)} text-white`}>
                        {applications[0].status.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Player Name:</span>
                      <span>{applications[0].player_full_name}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Age Group:</span>
                      <span>{applications[0].age_group?.toUpperCase()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Skill Level:</span>
                      <span className="capitalize">{applications[0].skill_level}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Applied:</span>
                      <span>{new Date(applications[0].created_at).toLocaleDateString()}</span>
                    </div>
                    {applications[0].status === "pending" && (
                      <Alert>
                        <Clock className="h-4 w-4" />
                        <AlertDescription>
                          Your application is being reviewed. We'll notify you once a decision is made.
                        </AlertDescription>
                      </Alert>
                    )}
                    {applications[0].status === "approved" && (
                      <Alert className="border-green-500 text-green-700">
                        <CheckCircle className="h-4 w-4" />
                        <AlertDescription>
                          Congratulations! Your application has been approved. Welcome to D3 Basketball Academy!
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-l-4 border-l-d3-lime">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Ready to Join D3?
                  </CardTitle>
                  <CardDescription>Start your basketball journey with us</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-gray-600">
                      You haven't submitted an application yet. Join thousands of young athletes who have transformed
                      their lives at D3 Basketball Academy.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-d3-lime" />
                        <span className="text-sm">Professional Training</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-d3-lime" />
                        <span className="text-sm">Academic Support</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-d3-lime" />
                        <span className="text-sm">Character Building</span>
                      </div>
                    </div>
                    <Button asChild className="bg-d3-lime hover:bg-lime-500 text-black font-bold">
                      <Link href="/apply">Submit Your Application</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Applications</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-d3-dark-blue">{applications.length}</div>
                  <p className="text-xs text-muted-foreground">Total submitted</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Programs</CardTitle>
                  <Trophy className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-d3-dark-blue">6</div>
                  <p className="text-xs text-muted-foreground">Available programs</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Age Groups</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-d3-dark-blue">6-21</div>
                  <p className="text-xs text-muted-foreground">Years old</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Registration</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-d3-dark-blue">Le 5,000</div>
                  <p className="text-xs text-muted-foreground">Application fee</p>
                </CardContent>
              </Card>
            </div>

            {/* Programs Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Available Programs</CardTitle>
                <CardDescription>Choose the program that best fits your age and skill level</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { name: "Mini Ballers", age: "6-9", price: "$50", color: "bg-d3-lime" },
                    { name: "Junior League", age: "10-14", price: "$75", color: "bg-d3-light-blue" },
                    { name: "Senior Development", age: "15-18", price: "$100", color: "bg-d3-medium-blue" },
                    { name: "Elite Program", age: "18-21", price: "$150", color: "bg-d3-dark-blue" },
                    { name: "Gym Access", age: "All Ages", price: "$30", color: "bg-gray-600" },
                    { name: "Coaches Clinic", age: "Coaches", price: "$80", color: "bg-d3-darker-blue" },
                  ].map((program) => (
                    <div key={program.name} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className={`w-full h-2 ${program.color} rounded-full mb-3`} />
                      <h3 className="font-semibold text-d3-dark-blue">{program.name}</h3>
                      <p className="text-sm text-gray-600">Ages: {program.age}</p>
                      <p className="text-lg font-bold text-d3-lime">{program.price}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest interactions with D3 Basketball Academy</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {applications.length > 0 ? (
                    applications.slice(0, 3).map((application) => (
                      <div key={application.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                        <div className={`w-2 h-2 ${getStatusColor(application.status)} rounded-full mt-2`}></div>
                        <div>
                          <p className="font-medium">Application for {application.player_full_name}</p>
                          <p className="text-sm text-muted-foreground">
                            Status: {application.status} • {new Date(application.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No recent activity</p>
                      <p className="text-sm text-gray-500">Submit your first application to get started</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </>

  )
}
