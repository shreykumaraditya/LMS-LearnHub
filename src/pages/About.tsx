import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Target,
  Users,
  Award,
  Heart,
  ArrowRight,
  GraduationCap,
  Globe,
  Lightbulb,
} from "lucide-react";

const About = () => {
  const stats = [
    { value: "500K+", label: "Active Students" },
    { value: "200+", label: "Expert Instructors" },
    { value: "1,200+", label: "Courses Available" },
    { value: "50+", label: "Countries Reached" },
  ];

  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description:
        "We believe education should be accessible to everyone, everywhere. Our mission is to democratize learning.",
    },
    {
      icon: Lightbulb,
      title: "Innovation First",
      description:
        "We constantly innovate our platform and curriculum to stay ahead of industry trends and student needs.",
    },
    {
      icon: Users,
      title: "Community Focused",
      description:
        "Our community of learners and instructors creates a supportive environment for growth and collaboration.",
    },
    {
      icon: Heart,
      title: "Student Success",
      description:
        "Every decision we make is guided by one question: Will this help our students succeed?",
    },
  ];

  const team = [
    {
      name: "Shiv Shul",
      role: "CEO & Founder",
      /*image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop",*/
    },
    {
      name: "Ganpati Jha",
      role: "Head of Content",
      /*image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",*/
    },
    {
      name: "Mihir Shul",
      role: "CTO",
      /*image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",*/
    },
    {
      name: "Raj saharan",
      role: "Head of Partnerships",
      /*image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop",*/
    },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold text-primary-foreground md:text-5xl">
              Empowering Learners
              <span className="block text-accent">Worldwide</span>
            </h1>
            <p className="text-lg text-primary-foreground/80">
              LearnHub is on a mission to transform lives through quality
              education. We connect passionate instructors with eager learners
              to create meaningful learning experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative -mt-12 z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 rounded-2xl bg-card p-8 shadow-xl md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl font-bold text-accent">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold md:text-4xl">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  LearnHub was founded in 2018 with a simple belief: that
                  education should know no boundaries. What started as a small
                  platform with just 10 courses has grown into a global learning
                  community.
                </p>
                <p>
                  Today, we serve over 500,000 students across 50+ countries,
                  offering more than 1,200 courses taught by industry experts.
                  Our platform has helped countless individuals change careers,
                  gain new skills, and achieve their dreams.
                </p>
                <p>
                  We're proud of how far we've come, but we're even more excited
                  about the future. As technology evolves, so do we – constantly
                  improving our platform to provide the best learning experience
                  possible.
                </p>
              </div>
              <Button className="mt-8" size="lg" asChild>
                <Link to="/courses">
                  Start Learning
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=600&fit=crop"
                  alt="Team collaboration"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-xl bg-accent p-6 shadow-xl">
                <GraduationCap className="h-12 w-12 text-accent-foreground" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-secondary/50 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Our Values</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              These core principles guide everything we do at LearnHub
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div
                key={index}
                className="rounded-xl border bg-card p-6 shadow-card transition-shadow hover:shadow-card-hover"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                  <value.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{value.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Meet Our Team
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              The passionate people behind LearnHub
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="mb-4 overflow-hidden rounded-2xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <Globe className="mx-auto mb-6 h-16 w-16 text-accent" />
          <h2 className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl">
            Join Our Global Community
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-primary-foreground/80">
            Be part of a worldwide network of learners and instructors committed
            to growth and excellence.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button variant="hero" size="lg" asChild>
              <Link to="/signup">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="hero-outline" size="lg" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
