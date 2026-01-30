import { Mail, Phone, MapPin, Facebook, Youtube, Instagram } from "lucide-react";
import logo from "@/assets/logo.jpg";

const Footer = () => {
  const quickLinks = [
    { label: "Khóa học", href: "#courses" },
    { label: "Về chúng tôi", href: "#about" },
    { label: "Blog", href: "#" },
    { label: "Liên hệ", href: "#contact" },
  ];

  const courses = [
    { label: "Giao tiếp cơ bản", href: "#" },
    { label: "IELTS", href: "#" },
    { label: "TOEIC", href: "#" },
    { label: "Tiếng Anh trẻ em", href: "#" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/share/1CRCZgqTA1/?mibextid=wwXIfr", label: "Facebook" },
    { icon: Youtube, href: "#", label: "Youtube" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ];

  return (
    <footer id="contact" className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-3 mb-4">
              <img src={logo} alt="English Station Logo" className="w-12 h-12 rounded-full" />
              <span className="text-xl font-bold">English Station</span>
            </a>
            <p className="text-background/70 mb-2 font-semibold italic">"Real Quality"</p>
            <p className="text-background/70 mb-6">
              Đồng hành cùng bạn trên hành trình chinh phục tiếng Anh. Học mọi lúc, mọi nơi.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Liên kết nhanh</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-background/70 hover:text-background transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Khóa học</h4>
            <ul className="space-y-3">
              {courses.map((course, index) => (
                <li key={index}>
                  <a href={course.href} className="text-background/70 hover:text-background transition-colors">
                    {course.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Liên hệ</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
                <span className="text-background/70">
                  Hẻm 330 tổ 18 ấp Văn Hải, Xã Long Thành, Tỉnh Đồng Nai, Việt Nam
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 shrink-0 text-primary" />
                <a href="tel:090 863 3990" className="text-background/70 hover:text-background transition-colors">
                  090 863 3990
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0 text-primary" />
                <a
                  href="mailto:anhngustation@gmail.com"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  anhngustation@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/10 mt-12 pt-8 text-center text-background/50">
          <p>© 2024 English Station. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
