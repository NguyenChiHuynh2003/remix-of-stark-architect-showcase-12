import { CheckCircle, Target, Heart, Zap } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Target,
      title: "Chương trình học bài bản",
      description: "Phù hợp từng lứa tuổi, từ thiếu nhi đến người lớn.",
    },
    {
      icon: Heart,
      title: "Giáo viên tận tâm",
      description: "Theo sát học viên, hỗ trợ tận tình trong suốt quá trình học.",
    },
    {
      icon: Zap,
      title: "Lộ trình rõ ràng",
      description: "Giúp học sinh cải thiện nhanh, nhận học viên mất gốc.",
    },
  ];

  const achievements = [
    "Nhận học viên mất gốc, học lại từ đầu",
    "Cơ sở vật chất hiện đại, máy lạnh",
    "Máy chiếu, bàn ghế mới 100%",
    "Phòng học siêu rộng, thoáng mát",
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-float">
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=500&fit=crop"
                alt="Classroom"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            
            {/* Floating stats */}
            <div className="absolute -bottom-6 -right-6 md:right-6 bg-card p-6 rounded-2xl shadow-float max-w-xs">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground">5+</span>
                </div>
                <div>
                  <p className="text-foreground font-bold text-lg">Năm kinh nghiệm</p>
                  <p className="text-muted-foreground text-sm">Đào tạo tiếng Anh</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="inline-block px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-medium mb-4">
              Về chúng tôi
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ưu điểm khi học tại <span className="text-gradient">English Station</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              English Station cam kết mang đến chương trình học chất lượng, giúp học viên tự tin sử dụng tiếng Anh trong giao tiếp và đạt điểm cao trong các kỳ thi.
            </p>

            {/* Features */}
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-foreground font-semibold mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {achievements.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-phone shrink-0" />
                  <span className="text-foreground text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
