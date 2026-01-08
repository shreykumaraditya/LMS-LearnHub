import { Link } from "react-router-dom";
import { Star, Clock, Users, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface CourseCardProps {
  id: string;
  title: string;
  instructor: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  students: number;
  duration: string;
  lessons: number;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
}

const CourseCard = ({
  id,
  title,
  instructor,
  image,
  price,
  originalPrice,
  rating,
  students,
  duration,
  lessons,
  category,
  level,
}: CourseCardProps) => {
  const levelColors = {
    Beginner: "bg-success/10 text-success",
    Intermediate: "bg-info/10 text-info",
    Advanced: "bg-accent/10 text-accent",
  };

  return (
    <Link to={`/courses/${id}`} className="group block">
      <div className="overflow-hidden rounded-xl border bg-card shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
        {/* Image */}
        <div className="relative aspect-video overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
            <div className="rounded-full bg-accent p-3">
              <PlayCircle className="h-8 w-8 text-accent-foreground" />
            </div>
          </div>
          <Badge className={`absolute left-3 top-3 ${levelColors[level]}`}>
            {level}
          </Badge>
        </div>

        {/* Content */}
        <div className="p-5">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-accent">
            {category}
          </p>
          <h3 className="mb-2 line-clamp-2 text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
            {title}
          </h3>
          <p className="mb-3 text-sm text-muted-foreground">by {instructor}</p>

          {/* Stats */}
          <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <PlayCircle className="h-4 w-4" />
              <span>{lessons} lessons</span>
            </div>
          </div>

          {/* Rating & Students */}
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="font-medium">{rating.toFixed(1)}</span>
              <span className="text-sm text-muted-foreground">
                ({students.toLocaleString()})
              </span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>{students.toLocaleString()} students</span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-foreground">
              ${price.toFixed(2)}
            </span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
