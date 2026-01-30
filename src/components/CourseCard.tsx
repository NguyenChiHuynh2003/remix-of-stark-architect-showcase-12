import { Clock, Users, BookOpen, Star } from "lucide-react";
import { Button } from "@/components/ui/button"; // Em sửa đường dẫn này về chuẩn project của anh

interface CourseCardProps {
  title: string;
  description: string;
  level: string;
  duration: string;
  students: number;
  lessons: number;
  rating: number;
  image: string;
  price: string;
  isPopular?: boolean;
}

const CourseCard = ({
  title,
  description,
  level,
  duration,
  students,
  lessons,
  rating,
  image,
  price,
  isPopular,
}: CourseCardProps) => {
  const levelColors: Record<string, string> = {
    "Cơ bản": "bg-green-100 text-green-700",
    "Trung cấp": "bg-yellow-100 text-yellow-700",
    "Nâng cao": "bg-red-100 text-red-700",
    "Luyện thi": "bg-purple-100 text-purple-700",
  };

  // --- HÀM XỬ LÝ CLICK ĐĂNG KÝ (MỚI THÊM) ---
  const handleRegisterClick = () => {
    // Tìm đến section có id="register" (ở file RegistrationSection)
    const registerSection = document.getElementById("register");
    if (registerSection) {
      registerSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-float transition-all duration-300 hover:-translate-y-2 border border-border h-full flex flex-col">
      {/* Image */}
      <div className="relative h-48 overflow-hidden shrink-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {isPopular && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full text-white text-xs font-bold shadow-lg">
            Phổ biến
          </div>
        )}

        <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-lg shadow-sm">
          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
          <span className="text-gray-800 font-bold text-xs">{rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 mb-3">
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${levelColors[level] || "bg-gray-100 text-gray-700"}`}>
            {level}
          </span>
        </div>

        <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors min-h-[3.5rem]">
          {title}
        </h3>

        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {description}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between mb-6 text-xs text-muted-foreground mt-auto">
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{lessons} bài</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            <span>{students}</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
          <div>
            <span className="text-lg font-bold text-primary block">{price}</span>
          </div>
          <Button 
            variant="default" 
            size="sm" 
            className="font-semibold shadow-md hover:shadow-lg transition-all"
            onClick={handleRegisterClick} // <--- GẮN SỰ KIỆN VÀO ĐÂY
          >
            Đăng ký
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;