import { useParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { courses } from "@/data/courses";
import {
  Star,
  Clock,
  PlayCircle,
  Users,
  Globe,
  Award,
  CheckCircle,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const CourseDetail = () => {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="mb-4 text-2xl font-bold">Course Not Found</h1>
          <p className="mb-6 text-muted-foreground">
            The course you're looking for doesn't exist.
          </p>
          <Button asChild>
            <Link to="/courses">Back to Courses</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const levelColors = {
    Beginner: "bg-success/10 text-success",
    Intermediate: "bg-info/10 text-info",
    Advanced: "bg-accent/10 text-accent",
  };

  return (
    <Layout>
      {/* Header */}
      <section className="gradient-hero py-12">
        <div className="container mx-auto px-4">
          <Link
            to="/courses"
            className="mb-6 inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Courses
          </Link>
          
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Course Info */}
            <div className="lg:col-span-2">
              <Badge className={`mb-4 ${levelColors[course.level]}`}>
                {course.level}
              </Badge>
              <h1 className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl">
                {course.title}
              </h1>
              <p className="mb-6 text-lg text-primary-foreground/80">
                {course.description}
              </p>

              {/* Stats */}
              <div className="mb-6 flex flex-wrap items-center gap-4 text-primary-foreground/80">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-accent text-accent" />
                  <span className="font-semibold text-primary-foreground">
                    {course.rating}
                  </span>
                  <span>({course.students.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-5 w-5" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <PlayCircle className="h-5 w-5" />
                  <span>{course.lessons} lessons</span>
                </div>
              </div>

              {/* Instructor */}
              <div className="flex items-center gap-3">
                <img
                  src={course.instructorImage}
                  alt={course.instructor}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm text-primary-foreground/60">
                    Created by
                  </p>
                  <p className="font-semibold text-primary-foreground">
                    {course.instructor}
                  </p>
                </div>
              </div>
            </div>

            {/* Pricing Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 overflow-hidden rounded-xl bg-card shadow-xl">
                <img
                  src={course.image}
                  alt={course.title}
                  className="aspect-video w-full object-cover"
                />
                <div className="p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="text-3xl font-bold">
                      ${course.price.toFixed(2)}
                    </span>
                    {course.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        ${course.originalPrice.toFixed(2)}
                      </span>
                    )}
                    {course.originalPrice && (
                      <Badge variant="secondary" className="bg-success/10 text-success">
                        {Math.round(
                          ((course.originalPrice - course.price) /
                            course.originalPrice) *
                            100
                        )}
                        % off
                      </Badge>
                    )}
                  </div>
                  <Button variant="accent" size="lg" className="mb-3 w-full">
                    Enroll Now
                  </Button>
                  <Button variant="outline" size="lg" className="w-full">
                    Add to Cart
                  </Button>
                  <p className="mt-4 text-center text-sm text-muted-foreground">
                    30-Day Money-Back Guarantee
                  </p>

                  <div className="mt-6 space-y-3 border-t pt-6">
                    <div className="flex items-center gap-3 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{course.duration} of content</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <PlayCircle className="h-4 w-4 text-muted-foreground" />
                      <span>{course.lessons} lessons</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <span>{course.language}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Award className="h-4 w-4 text-muted-foreground" />
                      <span>Certificate of completion</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-12">
              {/* What You'll Learn */}
              <div>
                <h2 className="mb-6 text-2xl font-bold">What You'll Learn</h2>
                <div className="grid gap-3 rounded-xl border bg-card p-6 sm:grid-cols-2">
                  {course.whatYouWillLearn.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-success" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Curriculum */}
              <div>
                <h2 className="mb-6 text-2xl font-bold">Course Curriculum</h2>
                <Accordion type="multiple" className="space-y-4">
                  {course.curriculum.map((section, index) => (
                    <AccordionItem
                      key={index}
                      value={`section-${index}`}
                      className="rounded-xl border bg-card px-4"
                    >
                      <AccordionTrigger className="hover:no-underline">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold">{section.section}</span>
                          <span className="text-sm text-muted-foreground">
                            {section.lectures.length} lectures
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2 pb-2">
                          {section.lectures.map((lecture, lectureIndex) => (
                            <li
                              key={lectureIndex}
                              className="flex items-center justify-between rounded-lg p-2 hover:bg-secondary/50"
                            >
                              <div className="flex items-center gap-3">
                                <PlayCircle className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm">{lecture.title}</span>
                                {lecture.preview && (
                                  <Badge variant="outline" className="text-xs">
                                    Preview
                                  </Badge>
                                )}
                              </div>
                              <span className="text-sm text-muted-foreground">
                                {lecture.duration}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              {/* Requirements */}
              <div>
                <h2 className="mb-6 text-2xl font-bold">Requirements</h2>
                <ul className="space-y-3">
                  {course.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <ChevronDown className="mt-0.5 h-5 w-5 flex-shrink-0 rotate-[-90deg] text-accent" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Instructor */}
              <div>
                <h2 className="mb-6 text-2xl font-bold">Your Instructor</h2>
                <div className="flex gap-6 rounded-xl border bg-card p-6">
                  <img
                    src={course.instructorImage}
                    alt={course.instructor}
                    className="h-24 w-24 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="mb-2 text-xl font-semibold">
                      {course.instructor}
                    </h3>
                    <p className="mb-4 text-muted-foreground">
                      {course.instructorBio}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        <span>4.8 Instructor Rating</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>100K+ Students</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CourseDetail;
