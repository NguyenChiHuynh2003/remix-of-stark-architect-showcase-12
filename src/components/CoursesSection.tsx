import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";

// 1. Định nghĩa kiểu dữ liệu trả về từ API Laravel
interface ApiCourse {
  id: number;
  name: string;
  description: string;
  level: string;
  duration: string;
  students_count: number;
  rating: number;
  image_url: string;
  price_formatted: string;
}

// 2. Định nghĩa kiểu dữ liệu mà CourseCard cần hiển thị
interface CourseDisplay {
  title: string;
  description: string;
  level: string;
  duration: string;
  students: number;
  lessons: number;
  rating: number;
  image: string;
  price: string;
  isPopular: boolean;
  ageRange: string;
}

const CoursesSection = () => {
  const [courses, setCourses] = useState<CourseDisplay[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        // Gọi API
        const response = await fetch(`${import.meta.env.VITE_API_URL}/courses`);
        const result = await response.json();

        if (result.data) {
          // Chuyển đổi dữ liệu từ API sang format của CourseCard
          const mappedCourses = result.data.map((item: ApiCourse) => ({
            title: item.name,
            description: item.description,
            level: item.level || "Cơ bản",
            duration: item.duration || "Theo khóa",
            students: item.students_count || 0,
            lessons: 24, // Mặc định số bài học (vì API chưa có cột này)
            rating: item.rating || 5.0,
            // Nếu API không có ảnh thì dùng ảnh mặc định
            image: item.image_url || "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop",
            price: item.price_formatted,
            isPopular: false, // Có thể cập nhật logic này sau
            ageRange: "Mọi lứa tuổi", // Có thể cập nhật logic này sau
          }));
          setCourses(mappedCourses);
        }
      } catch (error) {
        console.error("Lỗi khi tải khóa học:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return (
    <section id="courses" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-medium mb-4">
            Khóa học
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Các lớp <span className="text-gradient">đang tuyển sinh</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            English Station cung cấp các khóa học đa dạng từ thiếu nhi đến luyện thi chứng chỉ quốc tế. Đội ngũ giáo
            viên tận tâm sẽ đồng hành cùng bạn.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <p className="mt-4 text-gray-500">Đang tải danh sách khóa học...</p>
          </div>
        ) : (
          /* Course Grid */
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {courses.length > 0 ? (
              courses.map((course, index) => (
                <div key={index} className="animate-fade-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <CourseCard {...course} />
                </div>
              ))
            ) : (
              <div className="col-span-full text-center text-gray-500">
                Chưa có khóa học nào được đăng.
              </div>
            )}
          </div>
        )}

        {/* View All Button */}
        <div className="text-center mt-12">
          <a href="#" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
            Xem tất cả khóa học
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;