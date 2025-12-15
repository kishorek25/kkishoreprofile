export interface EducationItem {
  id: string;
  level: string;
  institution: string;
  year: string;
  marks: string;
  percentage: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency: string;
}

export interface ProjectItem {
  id: string;
  category: string;
  name: string;
  tech: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  imageUrl: string;
}

export interface ProfileData {
  hero: {
    name: string;
    tagline: string;
    welcomeMessage: string;
    description: string;
    profilePhoto: string;
  };
  education: EducationItem[];
  skills: SkillItem[];
  languages: LanguageItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  certificates: CertificateItem[];
  about: {
    name: string;
    dob: string;
    address: string;
  };
  contact: {
    email: string;
    linkedin: string;
  };
}

import profilePhotoDefault from "@/assets/profile-photo.jpeg";
import elewayteCertDefault from "@/assets/certificates/elewayte-java.jpeg";
import sihCertDefault from "@/assets/certificates/sih-2025.jpeg";
import screenshotDefault from "@/assets/certificates/Screenshot 2025-12-15 183704.png";

const defaultProfileData: ProfileData = {
  hero: {
    name: "Kishore",
    tagline: "B.Tech Artificial Intelligence and Data Science",
    welcomeMessage: "Welcome to my portfolio! I'm passionate about technology and innovation.",
    description: "I am passionate about software development and enjoy exploring how applications are designed, built, and scaled. I am developing skills in JavaScript, React, and Node.js, and I am open to learning across different areas of software development, including frontend, backend, and full-stack fundamentals. I enjoy hands-on learning, problem solving, and continuously improving my technical skills. I am seeking opportunities to learn, contribute, and grow as a software developer.",
    profilePhoto: profilePhotoDefault
  },
  education: [
    {
      id: "1",
      level: "10th Standard",
      institution: "Oxford Matric Higher Secondary School",
      year: "2021-22",
      marks: "439/500",
      percentage: "87.8%"
    },
    {
      id: "2",
      level: "11th Standard",
      institution: "Oxford Matric Higher Secondary School",
      year: "2022-23",
      marks: "501/600",
      percentage: "83.5%"
    },
    {
      id: "3",
      level: "12th Standard",
      institution: "Oxford Matric Higher Secondary School",
      year: "2023-24",
      marks: "536/600",
      percentage: "89.3%"
    },
    {
      id: "4",
      level: "B.Tech (Pursuing - II Year)",
      institution: "Saranathan College of Engineering",
      year: "2024-2028",
      marks: "CGPA: 8.86",
      percentage: "8.86"
    }
  ],
  skills: [
    { id: "1", name: "Python", level: "Basics" },
    { id: "2", name: "Java Programming", level: "Advanced" },
    { id: "3", name: "C Programming", level: "Basics" },
    { id: "4", name: "Web Development", level: "Intermediate" }
  ],
  languages: [
    { id: "1", name: "Tamil", proficiency: "Native" },
    { id: "2", name: "English", proficiency: "Fluent" },
    { id: "3", name: "Japanese", proficiency: "Studying" }
  ],
  projects: [
    {
      id: "1",
      category: "Web Development",
      name: "Smart Hostel Management",
      tech: "MySQL Based"
    },
    {
      id: "2",
      category: "Web Development",
      name: "Shopping Bill Generator",
      tech: "JavaFX"
    },
    {
      id: "3",
      category: "Web Development",
      name: "Unified Educational Interface",
      tech: "MySQL, React, Vite"
    }
  ],
  achievements: [
    {
      id: "1",
      title: "Smart India Hackathon 2025",
      description: "Grand Finalist"
    },
    {
      id: "2",
      title: "Full Stack Development Internship",
      description: "Completed at Cognify Company"
    },
    {
      id: "3",
      title: "Java Programming",
      description: "Completed at Elewayte Company"
    }
  ],
  certificates: [
    {
      id: "1",
      title: "Java Programming - Elewayte",
      imageUrl: elewayteCertDefault
    },
    {
      id: "2",
      title: "Smart India Hackathon 2025",
      imageUrl: sihCertDefault
    }
    ,{
      id: "3",
      title: "Screenshot 2025-12-15 183704",
      imageUrl: screenshotDefault
    }
  ],
  about: {
    name: "Kishore",
    dob: "25 March 2007",
    address: "52, Subramaniyar Kovil Street, Adirampattinam, Tamil Nadu - 614701"
  },
  contact: {
    email: "kishorekannan1085@gmail.com",
    linkedin: "https://www.linkedin.com/in/kishore-2007-k"
  }
};

const STORAGE_KEY = "kishore_portfolio_data";

export const getProfileData = (): ProfileData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error("Error reading profile data:", error);
  }
  return defaultProfileData;
};

export const saveProfileData = (data: ProfileData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving profile data:", error);
  }
};

export const resetProfileData = (): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProfileData));
};
