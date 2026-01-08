import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  GraduationCap,
  Users,
  DollarSign,
  BookOpen,
  TrendingUp,
  Plus,
  Upload,
  Settings,
  LogOut,
  BarChart3,
  Eye,
} from "lucide-react";
import { courses } from "@/data/courses";

const AdminDashboard = () => {
  const stats = [
    {
      title: "Total Students",
      value: "12,543",
      change: "+12%",
      icon: Users,
      color: "text-info",
      bgColor: "bg-info/10",
    },
    {
      title: "Total Courses",
      value: courses.length.toString(),
      change: "+2",
      icon: BookOpen,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      title: "Total Revenue",
      value: "$45,231",
      change: "+18%",
      icon: DollarSign,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Enrollments",
      value: "2,145",
      change: "+8%",
      icon: TrendingUp,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  ];

  const recentEnrollments = [
    { student: "John Doe", course: "Web Development Bootcamp", date: "2 hours ago" },
    { student: "Jane Smith", course: "Python for Data Science", date: "4 hours ago" },
    { student: "Mike Johnson", course: "iOS Development", date: "6 hours ago" },
    { student: "Sarah Williams", course: "UI/UX Design", date: "8 hours ago" },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r bg-card lg:block">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center gap-2 border-b px-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
              <GraduationCap className="h-5 w-5 text-accent-foreground" />
            </div>
            <span className="text-lg font-bold">LearnHub</span>
            <span className="ml-auto rounded bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
              Admin
            </span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-4">
            <Link
              to="/admin"
              className="flex items-center gap-3 rounded-lg bg-secondary px-3 py-2 text-foreground"
            >
              <BarChart3 className="h-5 w-5" />
              Dashboard
            </Link>
            <Link
              to="/admin/courses"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <BookOpen className="h-5 w-5" />
              Courses
            </Link>
            <Link
              to="/admin/create-course"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <Plus className="h-5 w-5" />
              Create Course
            </Link>
            <Link
              to="/admin/upload-lecture"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <Upload className="h-5 w-5" />
              Upload Lecture
            </Link>
            <Link
              to="/admin/students"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <Users className="h-5 w-5" />
              Students
            </Link>
            <Link
              to="#"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <Settings className="h-5 w-5" />
              Settings
            </Link>
          </nav>

          {/* Footer */}
          <div className="border-t p-4">
            <Link
              to="/"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <Eye className="h-5 w-5" />
              View Site
            </Link>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground hover:bg-secondary hover:text-foreground">
              <LogOut className="h-5 w-5" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-card px-6">
          <div>
            <h1 className="text-xl font-bold">Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Welcome back, Admin!
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="accent" asChild>
              <Link to="/admin/create-course">
                <Plus className="mr-2 h-4 w-4" />
                Create Course
              </Link>
            </Button>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {/* Stats Grid */}
          <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className={`rounded-xl p-3 ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <div className="flex items-center gap-2">
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <span className="text-xs font-medium text-success">
                        {stat.change}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Recent Enrollments */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Enrollments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentEnrollments.map((enrollment, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-lg border p-3"
                    >
                      <div>
                        <p className="font-medium">{enrollment.student}</p>
                        <p className="text-sm text-muted-foreground">
                          {enrollment.course}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {enrollment.date}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Courses */}
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Courses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {courses.slice(0, 4).map((course, index) => (
                    <div
                      key={course.id}
                      className="flex items-center gap-4 rounded-lg border p-3"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-sm font-bold text-accent">
                        {index + 1}
                      </span>
                      <div className="flex-1">
                        <p className="line-clamp-1 font-medium">{course.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {course.students.toLocaleString()} students
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">${course.price}</p>
                        <p className="text-xs text-muted-foreground">
                          ⭐ {course.rating}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="mt-8">
            <h2 className="mb-4 text-lg font-semibold">Quick Actions</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Button variant="outline" size="lg" className="justify-start h-auto py-4" asChild>
                <Link to="/admin/create-course">
                  <Plus className="mr-3 h-5 w-5 text-accent" />
                  <div className="text-left">
                    <p className="font-semibold">Create Course</p>
                    <p className="text-xs text-muted-foreground">Add a new course</p>
                  </div>
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="justify-start h-auto py-4" asChild>
                <Link to="/admin/upload-lecture">
                  <Upload className="mr-3 h-5 w-5 text-info" />
                  <div className="text-left">
                    <p className="font-semibold">Upload Lecture</p>
                    <p className="text-xs text-muted-foreground">Add video content</p>
                  </div>
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="justify-start h-auto py-4">
                <Users className="mr-3 h-5 w-5 text-success" />
                <div className="text-left">
                  <p className="font-semibold">Manage Students</p>
                  <p className="text-xs text-muted-foreground">View enrollments</p>
                </div>
              </Button>
              <Button variant="outline" size="lg" className="justify-start h-auto py-4">
                <BarChart3 className="mr-3 h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="font-semibold">View Analytics</p>
                  <p className="text-xs text-muted-foreground">Check performance</p>
                </div>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
