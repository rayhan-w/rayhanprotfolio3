import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'rayhan.kpkp@gmail.com',
    href: 'mailto:rayhan.kpkp@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+880 1797838961',
    href: 'tel:+8801797838961',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Saidpur, Bangladesh',
    href: '#',
  },
];

const socialLinks = [
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/rayhan-w',
    username: '@rayhan-w',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/rayhan-haidar',
    username: 'rayhan-haidar',
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--primary)/0.1)_1px,transparent_1px)] bg-[size:20px_20px] opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-card border border-border rounded-lg font-mono text-sm text-primary mb-4">
            <span className="text-muted-foreground">{'// '}</span>contact_me
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-mono">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            {/* Contact Details */}
            <div className="terminal-border p-6">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-muted-foreground font-mono text-sm">contact_info.json</span>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <a
                    key={info.label}
                    href={info.href}
                    className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg border border-border hover:border-primary transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <info.icon className="text-primary" size={24} />
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs font-mono">{info.label}</p>
                      <p className="font-mono font-semibold">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="terminal-border p-6">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-muted-foreground font-mono text-sm">social_links</span>
              </div>

              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center gap-3 p-4 bg-secondary/50 rounded-lg border border-border hover:border-primary transition-colors group"
                  >
                    <social.icon className="text-primary group-hover:scale-110 transition-transform" size={24} />
                    <div>
                      <p className="text-muted-foreground text-xs font-mono">{social.label}</p>
                      <p className="font-mono text-sm">{social.username}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="terminal-border p-6">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-muted-foreground font-mono text-sm">send_message.sh</span>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block font-mono text-sm text-muted-foreground mb-2">
                  <span className="text-primary">$</span> your_name
                </label>
                <Input
                  placeholder="John Doe"
                  className="font-mono bg-secondary/50 border-border focus:border-primary"
                />
              </div>

              <div>
                <label className="block font-mono text-sm text-muted-foreground mb-2">
                  <span className="text-primary">$</span> your_email
                </label>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  className="font-mono bg-secondary/50 border-border focus:border-primary"
                />
              </div>

              <div>
                <label className="block font-mono text-sm text-muted-foreground mb-2">
                  <span className="text-primary">$</span> message
                </label>
                <Textarea
                  placeholder="Your message..."
                  rows={5}
                  className="font-mono bg-secondary/50 border-border focus:border-primary resize-none"
                />
              </div>

              <Button size="lg" className="w-full font-mono glow-hover">
                <Send size={18} className="mr-2" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
