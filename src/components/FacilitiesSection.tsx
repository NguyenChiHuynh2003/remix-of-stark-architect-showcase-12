import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const FacilitiesSection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const facilities = [
    {
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop",
      title: "Phòng học rộng rãi",
      description: "Không gian học tập thoáng mát, đầy đủ ánh sáng",
    },
    {
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop",
      title: "Trang thiết bị hiện đại",
      description: "Máy chiếu, bảng tương tác hỗ trợ giảng dạy",
    },
    {
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop",
      title: "Lớp học nhỏ",
      description: "Sĩ số lớp vừa phải, giáo viên theo sát học viên",
    },
    {
      image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&h=400&fit=crop",
      title: "Bàn ghế mới 100%",
      description: "Nội thất mới, sạch sẽ, thoải mái",
    },
    {
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop",
      title: "Môi trường học tập",
      description: "Không gian thân thiện, truyền cảm hứng",
    },
    {
      image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop",
      title: "Khu vực tiếp đón",
      description: "Phụ huynh thoải mái chờ đợi con em",
    },
  ];

  const handlePrev = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? facilities.length - 1 : selectedImage - 1);
    }
  };

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === facilities.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <section id="facilities" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-medium mb-4">
            Cơ sở vật chất
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Không gian học tập <span className="text-gradient">hiện đại</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            English Station trang bị đầy đủ máy lạnh, máy chiếu, bàn ghế mới 100%, phòng học siêu rộng thoáng mát để học viên có trải nghiệm học tập tốt nhất.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-card cursor-pointer transition-all duration-300 hover:shadow-float hover:-translate-y-1"
              onClick={() => setSelectedImage(index)}
            >
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-primary-foreground">
                  <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm opacity-90">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Dialog */}
        <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl p-0 bg-transparent border-none shadow-none">
            <div className="relative">
              {/* Close button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-primary transition-colors z-10"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Image */}
              {selectedImage !== null && (
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src={facilities[selectedImage].image.replace("w=600&h=400", "w=1200&h=800")}
                    alt={facilities[selectedImage].title}
                    className="w-full h-auto"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-foreground/90 to-transparent">
                    <h3 className="font-bold text-xl text-primary-foreground mb-1">
                      {facilities[selectedImage].title}
                    </h3>
                    <p className="text-primary-foreground/80">
                      {facilities[selectedImage].description}
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 hover:bg-background flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-foreground" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 hover:bg-background flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-foreground" />
              </button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default FacilitiesSection;
