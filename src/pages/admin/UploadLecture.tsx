import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import {
  GraduationCap,
  ArrowLeft,
  Upload,
  Video,
  FileText,
  Save,
  X,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { courses } from "@/data/courses";

const UploadLecture = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    courseId: "",
    sectionName: "",
    lectureTitle: "",
    description: "",
    isPreview: false,
    duration: "",
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedFile) {
      toast({
        title: "No file selected",
        description: "Please select a video file to upload.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 200));
      setUploadProgress(i);
    }

    toast({
      title: "Lecture Uploaded!",
      description: "Your lecture has been uploaded successfully.",
    });

    setIsLoading(false);
    setUploadProgress(0);
    navigate("/admin");
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b bg-card">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Link
              to="/admin"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="hidden sm:inline">Back to Dashboard</span>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
              <GraduationCap className="h-5 w-5 text-accent-foreground" />
            </div>
            <span className="font-bold">LearnHub</span>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Upload Lecture</h1>
            <p className="text-muted-foreground">
              Add new video content to your courses
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Course Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Course & Section</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Select Course</Label>
                  <Select
                    value={formData.courseId}
                    onValueChange={(value) =>
                      setFormData({ ...formData, courseId: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a course" />
                    </SelectTrigger>
                    <SelectContent>
                      {courses.map((course) => (
                        <SelectItem key={course.id} value={course.id}>
                          {course.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sectionName">Section Name</Label>
                  <Input
                    id="sectionName"
                    placeholder="e.g., Getting Started"
                    value={formData.sectionName}
                    onChange={(e) =>
                      setFormData({ ...formData, sectionName: e.target.value })
                    }
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Enter an existing section name or create a new one
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Lecture Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Lecture Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="lectureTitle">Lecture Title</Label>
                  <Input
                    id="lectureTitle"
                    placeholder="e.g., Introduction to Variables"
                    value={formData.lectureTitle}
                    onChange={(e) =>
                      setFormData({ ...formData, lectureTitle: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="Brief description of what this lecture covers..."
                    rows={3}
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Duration</Label>
                  <Input
                    id="duration"
                    placeholder="e.g., 15:30"
                    value={formData.duration}
                    onChange={(e) =>
                      setFormData({ ...formData, duration: e.target.value })
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Format: MM:SS (will be auto-detected from video)
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="preview"
                    checked={formData.isPreview}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, isPreview: checked as boolean })
                    }
                  />
                  <Label htmlFor="preview" className="text-sm font-normal">
                    Make this lecture available for preview
                  </Label>
                </div>
              </CardContent>
            </Card>

            {/* Video Upload */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5" />
                  Video Upload
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!selectedFile ? (
                  <label className="flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed p-12 transition-colors hover:border-accent hover:bg-accent/5">
                    <input
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={handleFileSelect}
                    />
                    <div className="text-center">
                      <Upload className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                      <p className="mb-2 font-medium">
                        Drag and drop or click to upload
                      </p>
                      <p className="text-sm text-muted-foreground">
                        MP4, WebM, or MOV (max 2GB)
                      </p>
                    </div>
                  </label>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 rounded-lg border bg-secondary/50 p-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                        <Video className="h-6 w-6 text-accent" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{selectedFile.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatFileSize(selectedFile.size)}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setSelectedFile(null)}
                      >
                        <X className="h-5 w-5" />
                      </Button>
                    </div>

                    {isLoading && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Uploading...</span>
                          <span>{uploadProgress}%</span>
                        </div>
                        <Progress value={uploadProgress} className="h-2" />
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-4">
              <Button
                type="submit"
                size="lg"
                className="flex-1"
                disabled={isLoading || !selectedFile}
              >
                {isLoading ? (
                  "Uploading..."
                ) : (
                  <>
                    <Save className="mr-2 h-5 w-5" />
                    Upload Lecture
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => navigate("/admin")}
                disabled={isLoading}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default UploadLecture;
