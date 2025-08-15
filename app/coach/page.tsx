import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Home,
  Users,
  Calendar,
  FileText,
  UserCheck,
  Camera,
  Settings,
  LogOut,
  Plus,
  AlertCircle,
  TrendingUp,
  Clock,
} from "lucide-react"
import Link from "next/link"

export default function CoachDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-sky-600 text-white min-h-screen p-4">
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <Avatar className="w-16 h-16 mx-auto">
                <AvatarImage src="/placeholder.svg?height=64&width=64" />
                <AvatarFallback>FC</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-semibold">Fatmata Conteh</h2>
                <Badge variant="secondary" className="bg-white/20 text-white">
                  Coach
                </Badge>
              </div>
              <div className="bg-white/20 rounded-lg p-2">
                <p className="text-sm">2 players absent — Check attendance</p>
              </div>
            </div>

            <nav className="space-y-2">
              <Link href="/coach" className="flex items-center gap-3 p-3 rounded-lg bg-white/20 text-white">
                <Home className="h-5 w-5" />
                Dashboard
              </Link>
              <Link
                href="/coach/players"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Users className="h-5 w-5" />
                My Players
              </Link>
              <Link
                href="/coach/training"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Calendar className="h-5 w-5" />
                Training Plans
              </Link>
              <Link
                href="/coach/reports"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <FileText className="h-5 w-5" />
                Player Reports
              </Link>
              <Link
                href="/coach/attendance"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <UserCheck className="h-5 w-5" />
                Attendance Tracking
              </Link>
              <Link
                href="/coach/gallery"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Camera className="h-5 w-5" />
                Upload Gallery
              </Link>
              <Link
                href="/coach/settings"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Settings className="h-5 w-5" />
                Account Settings
              </Link>
              <button className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors w-full text-left">
                <LogOut className="h-5 w-5" />
                Logout
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold">Coach Dashboard</h1>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Player
                </Button>
                <Button className="bg-sky-500 hover:bg-sky-600">New Training Plan</Button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Players</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">24</div>
                  <p className="text-xs text-muted-foreground">Across all teams</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">87%</div>
                  <p className="text-xs text-muted-foreground">This month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Training Sessions</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">This week</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Reports</CardTitle>
                  <AlertCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-muted-foreground">Due this week</p>
                </CardContent>
              </Card>
            </div>

            {/* Training Plans & Players */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Training Plans</CardTitle>
                  <CardDescription>Upcoming training sessions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>AK</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">Amadou Kumara</p>
                          <p className="text-sm text-muted-foreground">Shooting Focus</p>
                        </div>
                      </div>
                      <Badge>Active</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>KS</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">Kadiatu Sesay</p>
                          <p className="text-sm text-muted-foreground">Ball Handling</p>
                        </div>
                      </div>
                      <Badge variant="outline">Scheduled</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>IS</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">Ibrahim Sesay</p>
                          <p className="text-sm text-muted-foreground">Defense Drills</p>
                        </div>
                      </div>
                      <Badge>Active</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Attendance Overview</CardTitle>
                  <CardDescription>Recent attendance tracking</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Today (Tue 3)</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">Shooting</span>
                        <Badge variant="secondary">Ball-Handling</Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Wed 6</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">Shooting</span>
                        <Badge variant="secondary">Shooting</Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Thu 7</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">Scrimmage</span>
                        <Badge variant="secondary">Scrimmage</Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Fri 12</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">Scrimmage</span>
                        <Badge variant="secondary">Scrimmage</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest updates and notifications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 p-3 border rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium">Training session completed</p>
                      <p className="text-sm text-muted-foreground">U15 team shooting practice - 18 players attended</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 border rounded-lg">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium">Player report pending</p>
                      <p className="text-sm text-muted-foreground">Monthly evaluation for Amadou Kamara due tomorrow</p>
                      <p className="text-xs text-muted-foreground">1 day ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 border rounded-lg">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium">New player registered</p>
                      <p className="text-sm text-muted-foreground">Sarah Johnson joined U14 team</p>
                      <p className="text-xs text-muted-foreground">3 days ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
