import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  getProfileData,
  saveProfileData,
  ProfileData,
  EducationItem,
  SkillItem,
  LanguageItem,
  ProjectItem,
  AchievementItem,
  CertificateItem,
} from "@/lib/profileData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import {
  LogOut,
  Save,
  Plus,
  Trash2,
  GraduationCap,
  Code,
  Languages,
  FolderKanban,
  Trophy,
  User,
  Mail,
  Eye,
  Settings,
  Award,
  ImageIcon,
  Upload,
} from "lucide-react";

const Admin = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<ProfileData | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const profilePhotoRef = useRef<HTMLInputElement>(null);
  const certificateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const isLoggedIn = sessionStorage.getItem("adminLoggedIn");
    if (isLoggedIn !== "true") {
      navigate("/");
      return;
    }
    setData(getProfileData());
  }, [navigate]);

  const handleSave = () => {
    if (data) {
      saveProfileData(data);
      toast({
        title: "Changes Saved",
        description: "Your profile has been updated successfully.",
      });
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminLoggedIn");
    navigate("/");
  };

  const handlePasswordChange = () => {
    if (newPassword.trim()) {
      localStorage.setItem("adminPassword", newPassword);
      setNewPassword("");
      toast({
        title: "Password Updated",
        description: "Your admin password has been changed.",
      });
    }
  };

  const generateId = () => Math.random().toString(36).substr(2, 9);

  // CRUD operations for lists
  const addEducation = () => {
    if (!data) return;
    const newItem: EducationItem = {
      id: generateId(),
      level: "",
      institution: "",
      year: "",
      marks: "",
      percentage: "",
    };
    setData({ ...data, education: [...data.education, newItem] });
  };

  const updateEducation = (id: string, field: keyof EducationItem, value: string) => {
    if (!data) return;
    setData({
      ...data,
      education: data.education.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const deleteEducation = (id: string) => {
    if (!data) return;
    setData({ ...data, education: data.education.filter((item) => item.id !== id) });
  };

  const addSkill = () => {
    if (!data) return;
    const newItem: SkillItem = { id: generateId(), name: "", level: "" };
    setData({ ...data, skills: [...data.skills, newItem] });
  };

  const updateSkill = (id: string, field: keyof SkillItem, value: string) => {
    if (!data) return;
    setData({
      ...data,
      skills: data.skills.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const deleteSkill = (id: string) => {
    if (!data) return;
    setData({ ...data, skills: data.skills.filter((item) => item.id !== id) });
  };

  const addLanguage = () => {
    if (!data) return;
    const newItem: LanguageItem = { id: generateId(), name: "", proficiency: "" };
    setData({ ...data, languages: [...data.languages, newItem] });
  };

  const updateLanguage = (id: string, field: keyof LanguageItem, value: string) => {
    if (!data) return;
    setData({
      ...data,
      languages: data.languages.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const deleteLanguage = (id: string) => {
    if (!data) return;
    setData({ ...data, languages: data.languages.filter((item) => item.id !== id) });
  };

  const addProject = () => {
    if (!data) return;
    const newItem: ProjectItem = { id: generateId(), category: "", name: "", tech: "" };
    setData({ ...data, projects: [...data.projects, newItem] });
  };

  const updateProject = (id: string, field: keyof ProjectItem, value: string) => {
    if (!data) return;
    setData({
      ...data,
      projects: data.projects.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const deleteProject = (id: string) => {
    if (!data) return;
    setData({ ...data, projects: data.projects.filter((item) => item.id !== id) });
  };

  const addAchievement = () => {
    if (!data) return;
    const newItem: AchievementItem = { id: generateId(), title: "", description: "" };
    setData({ ...data, achievements: [...data.achievements, newItem] });
  };

  const updateAchievement = (id: string, field: keyof AchievementItem, value: string) => {
    if (!data) return;
    setData({
      ...data,
      achievements: data.achievements.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const deleteAchievement = (id: string) => {
    if (!data) return;
    setData({ ...data, achievements: data.achievements.filter((item) => item.id !== id) });
  };

  // Profile photo handler
  const handleProfilePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && data) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData({ ...data, hero: { ...data.hero, profilePhoto: reader.result as string } });
      };
      reader.readAsDataURL(file);
    }
  };

  // Certificate handlers
  const handleCertificateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && data) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newCert: CertificateItem = {
          id: generateId(),
          title: file.name.replace(/\.[^/.]+$/, ""),
          imageUrl: reader.result as string,
        };
        setData({ ...data, certificates: [...data.certificates, newCert] });
      };
      reader.readAsDataURL(file);
    }
  };

  const updateCertificate = (id: string, title: string) => {
    if (!data) return;
    setData({
      ...data,
      certificates: data.certificates.map((cert) =>
        cert.id === id ? { ...cert, title } : cert
      ),
    });
  };

  const deleteCertificate = (id: string) => {
    if (!data) return;
    setData({ ...data, certificates: data.certificates.filter((cert) => cert.id !== id) });
  };

  if (!data) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-hero">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md shadow-soft">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            <span className="font-semibold text-foreground">Admin Dashboard</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/viewer")}
              className="border-border"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button
              size="sm"
              onClick={handleSave}
              className="gradient-primary text-primary-foreground"
            >
              <Save className="w-4 h-4 mr-2" />
              Save All
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="text-destructive">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl space-y-6">
        {/* Hero Section with Profile Photo */}
        <section className="bg-card rounded-lg shadow-card p-6 animate-slide-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Hero Section</h2>
          </div>
          
          {/* Profile Photo Upload */}
          <div className="mb-6">
            <Label className="text-foreground mb-2 block">Profile Photo</Label>
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-border">
                {data.hero.profilePhoto ? (
                  <img
                    src={data.hero.profilePhoto}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-muted-foreground" />
                  </div>
                )}
              </div>
              <div>
                <input
                  type="file"
                  accept="image/*"
                  ref={profilePhotoRef}
                  onChange={handleProfilePhotoChange}
                  className="hidden"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => profilePhotoRef.current?.click()}
                  className="border-border"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Photo
                </Button>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label className="text-foreground">Name</Label>
              <Input
                value={data.hero.name}
                onChange={(e) => setData({ ...data, hero: { ...data.hero, name: e.target.value } })}
                className="mt-1 bg-input border-border"
              />
            </div>
            <div>
              <Label className="text-foreground">Tagline</Label>
              <Input
                value={data.hero.tagline}
                onChange={(e) => setData({ ...data, hero: { ...data.hero, tagline: e.target.value } })}
                className="mt-1 bg-input border-border"
              />
            </div>
            <div className="md:col-span-2">
              <Label className="text-foreground">Welcome Message</Label>
              <Textarea
                value={data.hero.welcomeMessage}
                onChange={(e) =>
                  setData({ ...data, hero: { ...data.hero, welcomeMessage: e.target.value } })
                }
                className="mt-1 bg-input border-border"
                rows={2}
              />
            </div>
              <div className="md:col-span-2">
                <Label className="text-foreground">Description</Label>
                <Textarea
                  value={data.hero.description}
                  onChange={(e) =>
                    setData({ ...data, hero: { ...data.hero, description: e.target.value } })
                  }
                  className="mt-1 bg-input border-border"
                  rows={4}
                />
              </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="bg-card rounded-lg shadow-card p-6 animate-slide-up" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground">Education</h2>
            </div>
            <Button size="sm" onClick={addEducation} className="bg-primary/10 text-primary hover:bg-primary/20">
              <Plus className="w-4 h-4 mr-1" /> Add
            </Button>
          </div>
          <div className="space-y-4">
            {data.education.map((edu) => (
              <div key={edu.id} className="p-4 rounded-lg bg-muted/50 border border-border/50">
                <div className="grid gap-3 md:grid-cols-3">
                  <Input
                    placeholder="Level (10th, 12th, etc.)"
                    value={edu.level}
                    onChange={(e) => updateEducation(edu.id, "level", e.target.value)}
                    className="bg-input border-border"
                  />
                  <Input
                    placeholder="Institution"
                    value={edu.institution}
                    onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                    className="bg-input border-border"
                  />
                  <Input
                    placeholder="Academic Year"
                    value={edu.year}
                    onChange={(e) => updateEducation(edu.id, "year", e.target.value)}
                    className="bg-input border-border"
                  />
                  <Input
                    placeholder="Marks"
                    value={edu.marks}
                    onChange={(e) => updateEducation(edu.id, "marks", e.target.value)}
                    className="bg-input border-border"
                  />
                  <Input
                    placeholder="Percentage/CGPA"
                    value={edu.percentage}
                    onChange={(e) => updateEducation(edu.id, "percentage", e.target.value)}
                    className="bg-input border-border"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteEducation(edu.id)}
                    className="text-destructive hover:text-destructive/80"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section className="bg-card rounded-lg shadow-card p-6 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Code className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground">Skills</h2>
            </div>
            <Button size="sm" onClick={addSkill} className="bg-primary/10 text-primary hover:bg-primary/20">
              <Plus className="w-4 h-4 mr-1" /> Add
            </Button>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {data.skills.map((skill) => (
              <div key={skill.id} className="flex gap-2">
                <Input
                  placeholder="Skill Name"
                  value={skill.name}
                  onChange={(e) => updateSkill(skill.id, "name", e.target.value)}
                  className="bg-input border-border"
                />
                <Input
                  placeholder="Level"
                  value={skill.level}
                  onChange={(e) => updateSkill(skill.id, "level", e.target.value)}
                  className="bg-input border-border w-32"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteSkill(skill.id)}
                  className="text-destructive hover:text-destructive/80"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Languages Section */}
        <section className="bg-card rounded-lg shadow-card p-6 animate-slide-up" style={{ animationDelay: "300ms" }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Languages className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground">Languages</h2>
            </div>
            <Button size="sm" onClick={addLanguage} className="bg-primary/10 text-primary hover:bg-primary/20">
              <Plus className="w-4 h-4 mr-1" /> Add
            </Button>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {data.languages.map((lang) => (
              <div key={lang.id} className="flex gap-2">
                <Input
                  placeholder="Language"
                  value={lang.name}
                  onChange={(e) => updateLanguage(lang.id, "name", e.target.value)}
                  className="bg-input border-border"
                />
                <Input
                  placeholder="Proficiency"
                  value={lang.proficiency}
                  onChange={(e) => updateLanguage(lang.id, "proficiency", e.target.value)}
                  className="bg-input border-border w-32"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteLanguage(lang.id)}
                  className="text-destructive hover:text-destructive/80"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section className="bg-card rounded-lg shadow-card p-6 animate-slide-up" style={{ animationDelay: "400ms" }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <FolderKanban className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground">Projects</h2>
            </div>
            <Button size="sm" onClick={addProject} className="bg-primary/10 text-primary hover:bg-primary/20">
              <Plus className="w-4 h-4 mr-1" /> Add
            </Button>
          </div>
          <div className="space-y-3">
            {data.projects.map((project) => (
              <div key={project.id} className="flex gap-2 flex-wrap md:flex-nowrap">
                <Input
                  placeholder="Category"
                  value={project.category}
                  onChange={(e) => updateProject(project.id, "category", e.target.value)}
                  className="bg-input border-border w-full md:w-32"
                />
                <Input
                  placeholder="Project Name"
                  value={project.name}
                  onChange={(e) => updateProject(project.id, "name", e.target.value)}
                  className="bg-input border-border flex-1"
                />
                <Input
                  placeholder="Technologies"
                  value={project.tech}
                  onChange={(e) => updateProject(project.id, "tech", e.target.value)}
                  className="bg-input border-border w-full md:w-48"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteProject(project.id)}
                  className="text-destructive hover:text-destructive/80"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements Section */}
        <section className="bg-card rounded-lg shadow-card p-6 animate-slide-up" style={{ animationDelay: "500ms" }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground">Achievements</h2>
            </div>
            <Button size="sm" onClick={addAchievement} className="bg-primary/10 text-primary hover:bg-primary/20">
              <Plus className="w-4 h-4 mr-1" /> Add
            </Button>
          </div>
          <div className="space-y-3">
            {data.achievements.map((achievement) => (
              <div key={achievement.id} className="flex gap-2">
                <Input
                  placeholder="Title"
                  value={achievement.title}
                  onChange={(e) => updateAchievement(achievement.id, "title", e.target.value)}
                  className="bg-input border-border"
                />
                <Input
                  placeholder="Description"
                  value={achievement.description}
                  onChange={(e) => updateAchievement(achievement.id, "description", e.target.value)}
                  className="bg-input border-border flex-1"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteAchievement(achievement.id)}
                  className="text-destructive hover:text-destructive/80"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Certificates Section */}
        <section className="bg-card rounded-lg shadow-card p-6 animate-slide-up" style={{ animationDelay: "550ms" }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Award className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground">Certificates</h2>
            </div>
            <div>
              <input
                type="file"
                accept="image/*"
                ref={certificateInputRef}
                onChange={handleCertificateUpload}
                className="hidden"
              />
              <Button
                size="sm"
                onClick={() => certificateInputRef.current?.click()}
                className="bg-primary/10 text-primary hover:bg-primary/20"
              >
                <Plus className="w-4 h-4 mr-1" /> Upload Certificate
              </Button>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {data.certificates.map((cert) => (
              <div key={cert.id} className="p-3 rounded-lg bg-muted/50 border border-border/50">
                <div className="aspect-[4/3] rounded-lg overflow-hidden mb-2">
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex gap-2">
                  <Input
                    placeholder="Certificate Title"
                    value={cert.title}
                    onChange={(e) => updateCertificate(cert.id, e.target.value)}
                    className="bg-input border-border flex-1"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteCertificate(cert.id)}
                    className="text-destructive hover:text-destructive/80"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="bg-card rounded-lg shadow-card p-6 animate-slide-up" style={{ animationDelay: "600ms" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">About Me</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <Label className="text-foreground">Full Name</Label>
              <Input
                value={data.about.name}
                onChange={(e) => setData({ ...data, about: { ...data.about, name: e.target.value } })}
                className="mt-1 bg-input border-border"
              />
            </div>
            <div>
              <Label className="text-foreground">Date of Birth</Label>
              <Input
                value={data.about.dob}
                onChange={(e) => setData({ ...data, about: { ...data.about, dob: e.target.value } })}
                className="mt-1 bg-input border-border"
              />
            </div>
            <div>
              <Label className="text-foreground">Address</Label>
              <Input
                value={data.about.address}
                onChange={(e) => setData({ ...data, about: { ...data.about, address: e.target.value } })}
                className="mt-1 bg-input border-border"
              />
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-card rounded-lg shadow-card p-6 animate-slide-up" style={{ animationDelay: "700ms" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Contact</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label className="text-foreground">Email</Label>
              <Input
                value={data.contact.email}
                onChange={(e) =>
                  setData({ ...data, contact: { ...data.contact, email: e.target.value } })
                }
                className="mt-1 bg-input border-border"
              />
            </div>
            <div>
              <Label className="text-foreground">LinkedIn URL</Label>
              <Input
                value={data.contact.linkedin}
                onChange={(e) =>
                  setData({ ...data, contact: { ...data.contact, linkedin: e.target.value } })
                }
                className="mt-1 bg-input border-border"
              />
            </div>
          </div>
        </section>

        {/* Change Password Section */}
        <section className="bg-card rounded-lg shadow-card p-6 animate-slide-up" style={{ animationDelay: "800ms" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Settings className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Change Admin Password</h2>
          </div>
          <div className="flex gap-3">
            <Input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="bg-input border-border max-w-xs"
            />
            <Button onClick={handlePasswordChange} variant="outline" className="border-border">
              Update Password
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Admin;
