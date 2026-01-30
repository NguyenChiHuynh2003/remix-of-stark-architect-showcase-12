import { MessageCircle, Phone } from "lucide-react";

const FloatingContacts = () => {
  const contacts = [
    {
      name: "Messenger",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
          <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.13.26.35.27.57l.05 1.78c.04.57.61.94 1.13.71l1.98-.87c.17-.08.36-.1.55-.06.91.25 1.87.38 2.88.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2zm6.17 7.35l-3.02 4.8c-.48.77-1.52.97-2.25.43l-2.4-1.8a.6.6 0 00-.72 0l-3.24 2.46c-.43.33-.99-.17-.7-.63l3.02-4.8c.48-.77 1.52-.97 2.25-.43l2.4 1.8a.6.6 0 00.72 0l3.24-2.46c.43-.33.99.17.7.63z" />
        </svg>
      ),
      href: "https://www.facebook.com/people/English-Station/100095023250956/",
      bgColor: "bg-messenger hover:bg-messenger/90",
    },
    {
      name: "Zalo",
      icon: (
        <svg viewBox="0 0 48 48" className="w-6 h-6 fill-current">
          <path d="M24 4C12.95 4 4 12.95 4 24s8.95 20 20 20 20-8.95 20-20S35.05 4 24 4zm7.17 27.09c-.47.67-1.36.93-2.13.64-2.24-.87-4.35-2.02-6.15-3.46-1.67-1.33-3.05-2.97-4.09-4.81-.82-1.45-1.4-3.03-1.74-4.66-.25-1.19.56-2.35 1.75-2.6.49-.1 1 .04 1.4.38.4.34.64.83.68 1.35.12 1.54.52 3.04 1.2 4.42.34.69.78 1.33 1.3 1.89.21.23.52.33.82.27.3-.06.55-.26.67-.53l.98-2.24c.19-.44.68-.67 1.14-.54l3.42 1c.47.14.78.58.76 1.07-.03.74-.15 1.47-.35 2.18-.27.95-.86 1.79-1.66 2.39v.25z" />
        </svg>
      ),
      href: "https://zalo.me/yourphone",
      bgColor: "bg-zalo hover:bg-zalo/90",
    },
    {
      name: "Điện thoại",
      icon: <Phone className="w-6 h-6" />,
      href: "tel:+84908633990",
      bgColor: "bg-phone hover:bg-phone/90",
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {contacts.map((contact, index) => (
        <a
          key={contact.name}
          href={contact.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            ${contact.bgColor}
            w-14 h-14 rounded-full flex items-center justify-center
            text-white shadow-float
            transition-all duration-300
            hover:scale-110 hover:-translate-y-1
            animate-fade-in
            group relative
          `}
          style={{ animationDelay: `${index * 100}ms` }}
          aria-label={contact.name}
        >
          {contact.icon}
          <span className="absolute right-full mr-3 px-3 py-1.5 bg-card text-foreground text-sm font-medium rounded-lg shadow-card opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {contact.name}
          </span>
        </a>
      ))}
    </div>
  );
};

export default FloatingContacts;
