import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Send, Phone, MessageCircle, Loader2 } from "lucide-react";

const RegistrationSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    parentName: "",
    phone: "",
    studentName: "",
    age: "",
    course: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const courses = [
    "Anh Văn Thiếu Nhi (4-11 tuổi)",
    "Anh Văn Thiếu Niên (12-17 tuổi)",
    "Kèm Chương Trình Phổ Thông",
    "Starters - Movers - Flyers",
    "KET - PET",
    "IELTS - TOEIC - SAT - VSTEP",
  ];

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    if (!formData.parentName.trim()) {
      toast({ title: "Thiếu thông tin", description: "Vui lòng nhập họ tên phụ huynh", variant: "destructive" });
      return false;
    }
    if (!formData.phone.trim() || !/^[0-9]{10,11}$/.test(formData.phone.trim())) {
      toast({ title: "Số điện thoại sai", description: "Vui lòng nhập 10-11 số", variant: "destructive" });
      return false;
    }
    if (!formData.studentName.trim()) {
      toast({ title: "Thiếu thông tin", description: "Vui lòng nhập tên học viên", variant: "destructive" });
      return false;
    }
    if (!formData.course) {
      toast({ title: "Thiếu thông tin", description: "Vui lòng chọn khóa học", variant: "destructive" });
      return false;
    }
    return true;
  };

  // --- HÀM GỬI API VỀ LARAVEL (MỚI THÊM) ---
  const saveToDatabase = async () => {
    try {
      // Ghép thông tin chi tiết vào message để gửi về DB
      const detailedMessage = `Học viên: ${formData.studentName} (${formData.age} tuổi) | Khóa: ${formData.course} | Note: ${formData.message}`;

      // Gọi API Laravel
      await fetch(`${import.meta.env.VITE_API_URL}/consultations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          full_name: formData.parentName, // Lưu tên phụ huynh
          phone: formData.phone,
          email: "", // Có thể để trống nếu form không có
          course_id: 1, // Mặc định ID 1 (hoặc anh có thể map ID theo tên khóa học)
          message: detailedMessage, // Lưu chi tiết vào ghi chú
        }),
      });
      // Không cần chờ result, gửi thành công hay thất bại cũng không chặn việc mở Zalo
    } catch (error) {
      console.error("Lỗi lưu database:", error);
    }
  };

  const handleSubmitZalo = async () => {
    if (!validateForm()) return;
    setIsSubmitting(true);

    // 1. Lưu vào Database trước (chạy ngầm)
    await saveToDatabase();

    // 2. Tạo nội dung tin nhắn Zalo
    const message = `🎓 ĐĂNG KÝ TƯ VẤN - ENGLISH STATION\n\n👤 Phụ huynh: ${formData.parentName}\n📞 SĐT: ${formData.phone}\n👦 Học viên: ${formData.studentName}\n🎂 Tuổi: ${formData.age || "Chưa cung cấp"}\n📚 Khóa: ${formData.course}\n💬 Note: ${formData.message}`;

    // 3. Mở Zalo
    const zaloLink = `https://zalo.me/0908633990?text=${encodeURIComponent(message)}`;
    window.open(zaloLink, "_blank");

    toast({ title: "Đã mở Zalo!", description: "Vui lòng gửi tin nhắn để hoàn tất." });
    setIsSubmitting(false);
  };

  const handleSubmitMessenger = async () => {
    if (!validateForm()) return;
    setIsSubmitting(true);

    // 1. Lưu vào Database trước
    await saveToDatabase();

    // 2. Mở Messenger
    const messengerLink = "https://m.me/100095023250956";
    window.open(messengerLink, "_blank");

    toast({ title: "Đã mở Messenger!", description: "Vui lòng gửi thông tin để được tư vấn." });
    setIsSubmitting(false);
  };

  const handleCall = () => {
    window.location.href = "tel:0908633990";
  };

  return (
    <section id="register" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-medium mb-4">
              Đăng ký tư vấn
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Bắt đầu hành trình <span className="text-gradient">chinh phục tiếng Anh</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Để lại thông tin, English Station sẽ liên hệ tư vấn miễn phí và sắp xếp lịch học phù hợp cho con bạn.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-card rounded-xl shadow-card">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Hotline tư vấn</p>
                  <p className="text-muted-foreground">090 863 39 90</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-card rounded-xl shadow-card">
                <div className="w-12 h-12 rounded-full bg-[#0068FF]/10 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-[#0068FF]" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Tư vấn qua Zalo</p>
                  <p className="text-muted-foreground">Phản hồi nhanh trong 5 phút</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-card p-8 rounded-3xl shadow-float">
            <h3 className="text-xl font-bold text-foreground mb-6">Thông tin đăng ký</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Họ tên phụ huynh <span className="text-destructive">*</span>
                </label>
                <Input
                  placeholder="Nhập họ tên phụ huynh"
                  value={formData.parentName}
                  onChange={(e) => handleChange("parentName", e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Số điện thoại <span className="text-destructive">*</span>
                </label>
                <Input
                  type="tel"
                  placeholder="Nhập số điện thoại"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value.replace(/\D/g, ""))}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Tên học viên <span className="text-destructive">*</span>
                  </label>
                  <Input
                    placeholder="Tên con"
                    value={formData.studentName}
                    onChange={(e) => handleChange("studentName", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Tuổi</label>
                  <Input
                    type="number"
                    placeholder="Tuổi"
                    value={formData.age}
                    onChange={(e) => handleChange("age", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Khóa học quan tâm <span className="text-destructive">*</span>
                </label>
                <Select value={formData.course} onValueChange={(value) => handleChange("course", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn khóa học" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course} value={course}>{course}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Ghi chú thêm</label>
                <Textarea
                  placeholder="Thời gian học mong muốn, yêu cầu đặc biệt..."
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  rows={3}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button
                  onClick={handleSubmitZalo}
                  disabled={isSubmitting}
                  className="flex-1 bg-[#0068FF] hover:bg-[#0054CC] text-white"
                >
                  {isSubmitting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Send className="w-4 h-4 mr-2" />}
                  Gửi qua Zalo
                </Button>
                <Button
                  onClick={handleSubmitMessenger}
                  disabled={isSubmitting}
                  variant="outline"
                  className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                   {isSubmitting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <MessageCircle className="w-4 h-4 mr-2" />}
                  Gửi qua Messenger
                </Button>
              </div>

              <Button
                onClick={handleCall}
                variant="ghost"
                className="w-full text-muted-foreground hover:text-foreground"
              >
                <Phone className="w-4 h-4 mr-2" />
                Hoặc gọi ngay: 090 863 39 90
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationSection;