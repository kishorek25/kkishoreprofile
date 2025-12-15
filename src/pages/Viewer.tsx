import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProfileData, ProfileData } from "@/lib/profileData";
import { SectionCard } from "@/components/ui/section-card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  GraduationCap,
  Code,
  Languages,
  FolderKanban,
  Trophy,
  User,
  Mail,
  ArrowLeft,
  Linkedin,
  MapPin,
  Calendar,
  Award,
} from "lucide-react";

const Viewer = () => {
  const [data, setData] = useState<ProfileData | null>(null);

  useEffect(() => {
    setData(getProfileData());
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-hero">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-md shadow-soft">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <span className="font-semibold text-foreground">{data.hero.name}'s Portfolio</span>
          <div className="w-20" />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center animate-fade-in">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary/30 shadow-hover">
            {data.hero.profilePhoto ? (
              <img
                src={data.hero.profilePhoto}
                alt={data.hero.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full gradient-primary flex items-center justify-center">
                <span className="text-4xl font-bold text-primary-foreground">
                  {data.hero.name.charAt(0)}
                </span>
              </div>
            )}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">
            {data.hero.name}
          </h1>
          <p className="text-lg md:text-xl text-primary font-medium mb-4">
            {data.hero.tagline}
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {data.hero.welcomeMessage}
          </p>
          {data.hero.description && (
            <p className="text-muted-foreground max-w-3xl mx-auto mt-4 leading-relaxed">
              {data.hero.description}
            </p>
          )}
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 pb-16 max-w-6xl">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Education */}
          <SectionCard title="Education" icon={<GraduationCap className="w-5 h-5" />} delay={100}>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-lg bg-muted/50 border border-border/50"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-foreground">{edu.level}</h4>
                    <span className="text-sm text-primary font-medium">{edu.percentage}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{edu.institution}</p>
                  <div className="flex justify-between items-center mt-2 text-xs text-muted-foreground">
                    <span>{edu.year}</span>
                    <span>{edu.marks}</span>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Skills */}
          <SectionCard title="Skills" icon={<Code className="w-5 h-5" />} delay={200}>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20"
                >
                  <span className="text-sm font-medium text-foreground">{skill.name}</span>
                  <span className="text-xs text-muted-foreground ml-2">({skill.level})</span>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Languages */}
          <SectionCard title="Languages" icon={<Languages className="w-5 h-5" />} delay={300}>
            <div className="grid grid-cols-2 gap-3">
              {data.languages.map((lang) => (
                <div
                  key={lang.id}
                  className="p-3 rounded-lg bg-accent/50 border border-accent text-center"
                >
                  <p className="font-medium text-foreground">{lang.name}</p>
                  <p className="text-xs text-muted-foreground">{lang.proficiency}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Projects */}
          <SectionCard title="Projects" icon={<FolderKanban className="w-5 h-5" />} delay={400}>
            <div className="space-y-3">
              {data.projects.map((project) => (
                <div
                  key={project.id}
                  className="p-4 rounded-lg bg-muted/50 border border-border/50"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary font-medium">
                      {project.category}
                    </span>
                  </div>
                  <h4 className="font-semibold text-foreground">{project.name}</h4>
                  <p className="text-sm text-muted-foreground">{project.tech}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Achievements */}
          <SectionCard title="Achievements" icon={<Trophy className="w-5 h-5" />} delay={500}>
            <div className="space-y-3">
              {data.achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="p-4 rounded-lg bg-gradient-to-r from-primary/5 to-secondary/10 border border-primary/10"
                >
                  <h4 className="font-semibold text-foreground">{achievement.title}</h4>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Certificates */}
          <SectionCard title="Certificates" icon={<Award className="w-5 h-5" />} delay={550}>
            <div className="grid grid-cols-2 gap-3">
              {data.certificates.map((cert) => (
                <Dialog key={cert.id}>
                  <DialogTrigger asChild>
                    <div className="cursor-pointer group">
                      <div className="aspect-[4/3] rounded-lg overflow-hidden border border-border/50 hover:border-primary/50 transition-colors">
                        <img
                          src={cert.imageUrl}
                          alt={cert.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <p className="text-sm text-center mt-2 text-muted-foreground group-hover:text-foreground transition-colors">
                        {cert.title}
                      </p>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl">
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      className="w-full h-auto rounded-lg"
                    />
                    <p className="text-center font-medium mt-2">{cert.title}</p>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </SectionCard>

          {/* About Me */}
          <SectionCard title="About Me" icon={<User className="w-5 h-5" />} delay={600}>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Name</p>
                  <p className="text-foreground font-medium">{data.about.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Date of Birth</p>
                  <p className="text-foreground font-medium">{data.about.dob}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Address</p>
                  <p className="text-foreground font-medium">{data.about.address}</p>
                </div>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Contact Section */}
        <div className="mt-6">
          <SectionCard title="Contact" icon={<Mail className="w-5 h-5" />} delay={700}>
            <div className="flex flex-wrap gap-4">
              <a
                href={`mailto:${data.contact.email}`}
                className="flex items-center gap-2 px-4 py-3 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors border border-primary/20"
              >
                <Mail className="w-5 h-5 text-primary" />
                <span className="text-foreground font-medium">{data.contact.email}</span>
              </a>
              <a
                href={data.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors border border-primary/20"
              >
                <Linkedin className="w-5 h-5 text-primary" />
                <span className="text-foreground font-medium">LinkedIn Profile</span>
              </a>
            </div>
          </SectionCard>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-muted-foreground text-sm border-t border-border">
        <p>© 2025 {data.hero.name}. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Viewer;
