import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";
import emailjs from "@emailjs/browser";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Live Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

const EXPERIENCE = [
  {
    title: "Frontend Engineer Intern",
    company: "Acculizein Tech Private Limited",
    duration: "03/2025 to 05/2025",
    details: "Building modern, responsive web applications with React, Tailwind CSS, and JavaScript, ensuring clean architecture, reusable components, and a great user experience.",
  },
  {
    title: "Full Stack Developer Intern",
    company: "Ministry of Defence, DRDO",
    duration: "07/2025 - 08/2025",
    details: "Developed a DRDO Transporting System clone using React.js and Node.js for secure resource management and transfer.Implemented responsive UI and REST APIs to ensure efficient communication and reliable user interaction.",
  },
  {
    title: "SDE Intern-MERN Stack Developer",
    company: "Tecktok 4U",
    duration: "02/2026 - 05/2026",
    details: "My role was to design the application and ensure a smooth and user-friendly interface. I was also responsible for application testing and handling the deployment process to ensure the system runs properly.",
  },
];

const EDUCATION = [
  {
     
    degree: "Higher Secondary (PCM)",
    school: "S.M.K English Medium School",
    year: "2021 - 2022",
    description: "Study in physics, math, and digital systems foundations.",
  },
  {

    degree: "B.Tech in Computer Science",
    school: "Dr. A.P.J. Abdul Kalam Technical University, Lucknow ",
    year: "2022 - 2026",
    description: "Focus on human-computer interaction, web engineering, and UX systems.",
  },
 
];

const PROJECTS = [
  {
    title: "NewTube",
    description: "Video streaming platform with personalized recommendations, real-time chat, and interactive UI.",
    tech: ["React", "MongoDB", "Node.js"],
    image: "/projects/Youtube.svg",
    live: "",
    repo: "https://github.com/divgupta11/NewTube_Project.git",
  },
  {
    title: "Shopsy",
    description: "E-commerce platform with dynamic product pages, interactive UI, and smooth animations.",
    tech: ["React", "Tailwind", "Framer Motion", "GSAP"],
    image: "/projects/shop.svg",
    live: "https://shopsy-main-dun.vercel.app/",
    repo: "https://github.com/divgupta11/shopsy-main.git",
  },
  {
    title: "Image Project",
    description: "Secure image upload and management system with RESTful API and cloud storage integration.",
    tech: ["Node.js", "Express.js", "MongoDB","Postman"],
    image: "/projects/Image.svg",
    live: "https://image-seven-amber.vercel.app/",
    repo: "https://github.com/divgupta11/Image.git",
  },
];

const ACHIEVEMENTS = [
  {
    title: "Aptron Full Stack Certification",
    meta: "Complition of a comprehensive full stack development program covering frontend and backend technologies.",
  },
  {
    title: "HackerRank Python Certificate",
    meta: "During the practice of Python programming, I have successfully completed the HackerRank Python Quiz Certificate",
  },
  {
    title: "Certified with BrightChamps ",
    meta: "Selecting in BrightChamps for the role of coding instructor",
  },
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/divgupta11" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/divyanshi-gupta-98334424b/" },

];

const RESUME_FILE = "/Divyanshi-Gupta-Resume.pdf";

function openGmailCompose({ name, email, message, toEmail }) {
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  );
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    toEmail
  )}&su=${subject}&body=${body}`;

  window.open(gmailUrl, "_blank", "noopener,noreferrer");
}

function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section[data-section]"));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.getAttribute("data-section"));
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

function ProfileCard3D() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 4);

    const cardGeometry = new THREE.BoxGeometry(2.4, 3.2, 0.15);
    const cardMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#4f7cff"),
      metalness: 0.25,
      roughness: 0.25,
    });
    const card = new THREE.Mesh(cardGeometry, cardMaterial);

    const ringGeometry = new THREE.TorusGeometry(1.6, 0.05, 16, 80);
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#7a5cff"),
      metalness: 0.6,
      roughness: 0.2,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 3;

    const light = new THREE.PointLight("#a2c1ff", 1.2, 10);
    light.position.set(2, 2, 4);
    const ambient = new THREE.AmbientLight("#ffffff", 0.6);

    scene.add(card, ring, light, ambient);

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    resize();
    window.addEventListener("resize", resize);

    let frame = 0;
    const animate = () => {
      frame += 0.01;
      card.rotation.y = frame * 0.6;
      card.rotation.x = Math.sin(frame) * 0.1;
      ring.rotation.z = frame * 0.4;
      ring.position.y = Math.sin(frame) * 0.2;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cardGeometry.dispose();
      cardMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-[220px] w-full max-w-[18rem] sm:h-[300px] sm:max-w-sm lg:h-[360px]">
      <canvas ref={canvasRef} className="h-full w-full" />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <img
          src="/developer-illustration.svg"
          alt="3D developer illustration"
          className="h-36 w-36 object-contain drop-shadow-[0_18px_35px_rgba(52,102,255,0.35)] sm:h-48 sm:w-48 lg:h-60 lg:w-60"
        />
        <p className="mt-3 text-center text-[11px] uppercase tracking-[0.26em] text-white/70 sm:mt-4 sm:text-sm sm:tracking-[0.3em]">
          Full Stack Software Developer
        </p>
      </div>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState("dark");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const activeSection = useActiveSection();
  const heroTitle = "Hi, I am Divyanshi Gupta";
  const [typedTitle, setTypedTitle] = useState("");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("light", theme === "light");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    let timeoutId;

    const tick = () => {
      if (!isDeleting) {
        index += 1;
        setTypedTitle(heroTitle.slice(0, index));

        if (index === heroTitle.length) {
          isDeleting = true;
          timeoutId = window.setTimeout(tick, 1400);
          return;
        }

        timeoutId = window.setTimeout(tick, 75);
        return;
      }

      index -= 1;
      setTypedTitle(heroTitle.slice(0, index));

      if (index === 0) {
        isDeleting = false;
        timeoutId = window.setTimeout(tick, 350);
        return;
      }

      timeoutId = window.setTimeout(tick, 40);
    };

    timeoutId = window.setTimeout(tick, 250);
    return () => window.clearTimeout(timeoutId);
  }, []);

  const navLinks = useMemo(() => NAV_ITEMS, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (formStatus.message) {
      setFormStatus({ type: "", message: "" });
    }
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formState.name.trim()) return "Please enter your name.";
    if (!formState.email.match(/^\S+@\S+\.\S+$/)) return "Please enter a valid email.";
    if (!formState.message.trim()) return "Please enter a message.";
    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const error = validateForm();
    if (error) {
      setFormStatus({ type: "error", message: error });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const gmailAddress = import.meta.env.VITE_CONTACT_EMAIL || "guptadivyanshi15@gmail.com";

    try {
      if (!serviceId || !templateId || !publicKey) {
        openGmailCompose({
          name: formState.name,
          email: formState.email,
          message: formState.message,
          toEmail: gmailAddress,
        });
        setFormStatus({
          type: "success",
          message: "Gmail draft opened successfully. Please click send in Gmail.",
        });
        setFormState({ name: "", email: "", message: "" });
        return;
      }

      setIsSubmitting(true);
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formState.name,
          from_email: formState.email,
          message: formState.message,
          to_email: gmailAddress,
          reply_to: formState.email,
        },
        publicKey
      );

      setFormStatus({ type: "success", message: "Message sent successfully." });
      setFormState({ name: "", email: "", message: "" });
    } catch (err) {
      setFormStatus({ type: "error", message: "Something went wrong. Try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden gradient-bg">
      <Navbar
        items={navLinks}
        theme={theme}
        setTheme={setTheme}
        onMenu={() => setSidebarOpen((prev) => !prev)}
      />
      <Sidebar
        items={navLinks}
        active={activeSection}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="pt-20 sm:pt-24">
        <Section id="home">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div className="space-y-6 text-center lg:text-left">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="hero-heading text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl xl:text-6xl"
              >
                <span className="hero-heading__typed">
                  {typedTitle}
                  <span className="hero-heading__cursor" aria-hidden="true" />
                </span>
                <span className="block text-white/70">Full Stack Software Developer</span>
              </motion.h1>
              <p className="mx-auto max-w-xl text-base text-white/70 sm:text-lg lg:mx-0">
                Passionate Full-Stack Developer specializing in creating responsive, high-performance web applications from front-end to back-end.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                <a
                  href={RESUME_FILE}
                  download="Divyanshi-Gupta-Resume.pdf"
                  className="w-full rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02] sm:w-auto"
                >
                  Download Resume
                </a>
                <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-white/70">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/20 px-3 py-1 transition hover:border-accent hover:text-accent"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="glass relative w-full max-w-[20rem] rounded-[28px] p-4 shadow-2xl sm:max-w-sm sm:rounded-[32px] sm:p-6">
                <ProfileCard3D />
              </div>
            </div>
          </div>
        </Section>

        <Section id="about">
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold sm:text-4xl">About Me</h2>
              <p className="text-white/70">
                I am a Full Stack Software Engineer with designing, developing, and deploying scalable, high-performance web applications skill using the MERN stack (MongoDB, Express.js, React.js, and Node.js).Strong experience in building responsive user interfaces with React, developing APIs with Node.js and Express, and managing databases using MongoDB. Skilled in using tools such as Git. Eager to contribute technical expertise and continue professional growth in a dynamic development environment.
              </p>
              <p className="text-white/70">
                My focus areas include React, 3D interfaces, performance optimization, and
                design tokens that help teams move faster.
              </p>
            </div>
            <div className="glass rounded-3xl p-6">
              <h3 className="mb-4 text-lg font-semibold">Skills Snapshot</h3>
              <div className="flex flex-wrap gap-3 text-sm">
                {[
                  "React",
                  "Node.js",
                  "Framer Motion",
                  "Tailwind CSS",
                  "MongoDB",
                  "JavaScript",
                  "Playwright",
                  "Git",
                  "Github",
                  "Postman",
                  "GSAP",
                  "SEO",
                  "LLM Integration",
                ].map((skill) => (
                  <span key={skill} className="rounded-full border border-white/20 px-4 py-2">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="resume">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
            <div className="glass rounded-3xl p-6 sm:p-8">
              <h2 className="text-3xl font-semibold sm:text-4xl">Resume Highlights</h2>
              <p className="mt-3 text-white/70">
                This section highlights my professional journey, technical skills, education, and project experience. It provides a quick overview of my qualifications and the work I have done in web development and software projects. You can preview my resume here or download it to explore my experience, achievements, and technical expertise in more detail.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {["Live Projects", "Open Source Contributions", "Internship", "Team Leadership"].map(
                  (item) => (
                    <div key={item} className="rounded-2xl border border-white/10 p-4">
                      <p className="text-sm text-white/70">{item}</p>
                    </div>
                  )
                )}
              </div>
            </div>
            <div className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-6">
              <div className="h-[220px] overflow-hidden rounded-2xl border border-white/10 bg-slate-950/40 sm:h-[260px] lg:h-[300px]">
                <object
                  data={RESUME_FILE}
                  type="application/pdf"
                  className="h-full w-full"
                >
                  <iframe
                    src={RESUME_FILE}
                    title="Divyanshi Gupta Resume Preview"
                    className="h-full w-full"
                  />
                </object>
              </div>
              <p className="mt-4 text-sm text-white/70">
                Preview the resume here or download the PDF directly.
              </p>
              <a
                href={RESUME_FILE}
                download="Divyanshi-Gupta-Resume.pdf"
                className="mt-6 rounded-full border border-accent px-6 py-3 text-center text-sm text-accent transition hover:bg-accent hover:text-white"
              >
                Download Resume
              </a>
            </div>
          </div>
        </Section>

        <Section id="education">
          <h2 className="text-3xl font-semibold sm:text-4xl">Education</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {EDUCATION.map((item) => (
              <motion.div
                key={item.degree}
                whileHover={{ y: -6 }}
                className="glass rounded-3xl p-6"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-accent">{item.year}</p>
                <h3 className="mt-3 text-xl font-semibold">{item.degree}</h3>
                <p className="mt-2 text-white/70">{item.school}</p>
                <p className="mt-4 text-sm text-white/60">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="experience">
          <h2 className="text-3xl font-semibold sm:text-4xl">Experience</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {EXPERIENCE.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -8 }}
                className="shine glass rounded-3xl p-6"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-accent">{item.duration}</p>
                <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-white/70">{item.company}</p>
                <p className="mt-4 text-sm text-white/60">{item.details}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="projects">
          <h2 className="text-3xl font-semibold sm:text-4xl">Live Projects</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {PROJECTS.map((project) => (
              <motion.div
                key={project.title}
                whileHover={{ rotateX: 4, rotateY: -4, y: -8 }}
                className="tilt-card glass flex h-full flex-col rounded-3xl p-6"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-36 w-full rounded-2xl object-cover sm:h-40"
                />
                <h3 className="mt-4 text-xl font-semibold">{project.title}</h3>
                <p className="mt-2 text-sm text-white/70">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  {project.tech.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/20 px-3 py-1">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-3 pt-6 text-sm sm:flex-row">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-accent px-4 py-2 text-center text-white"
                    >
                      Live Demo
                    </a>
                  )}
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/20 px-4 py-2 text-center text-white/70"
                  >
                    GitHub
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="achievements">
          <h2 className="text-3xl font-semibold sm:text-4xl">Achievements</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {ACHIEVEMENTS.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ scale: 1.03 }}
                className="glass rounded-3xl p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/20 text-2xl text-accent">
                  *
                </div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-white/60">{item.meta}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="contact">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
            <div>
              <h2 className="text-3xl font-semibold sm:text-4xl">Contact</h2>
              <p className="mt-3 text-white/70">
                Let us build something remarkable together. Share your idea or project details.
              </p>
              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                {["name", "email"].map((field) => (
                  <input
                    key={field}
                    name={field}
                    value={formState[field]}
                    onChange={handleChange}
                    placeholder={field[0].toUpperCase() + field.slice(1)}
                    type={field === "email" ? "email" : "text"}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-accent focus:outline-none"
                  />
                ))}
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Message"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-accent focus:outline-none"
                />
                {formStatus.message && (
                  <p
                    className={`text-sm ${
                      formStatus.type === "success" ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {formStatus.message}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
            <div className="glass rounded-3xl p-6 sm:p-8">
              <h3 className="text-xl font-semibold">Reach me directly</h3>
              <div className="mt-6 space-y-4 break-words text-sm text-white/70">
                <p>Email: guptadivyanshi15@gmail.com</p>
                <p>LinkedIn: linkedin.com/in/divyanshi-gupta-98334424b</p>
                <p>GitHub: github.com/divgupta11</p>
                <p>Location: Uttar Pradesh, India</p>
              </div>
            </div>
          </div>
        </Section>
      </main>
    </div>
  );
}

function Navbar({ items, theme, setTheme, onMenu }) {
  return (
    <header className="navbar-shell fixed inset-x-0 top-0 z-50 border-b backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-accent/20 px-3 py-1 text-xs uppercase tracking-[0.4em] text-accent">
            DG
          </span>
          <p className="text-sm uppercase tracking-[0.3em] text-white/70 text-invert">
            Portfolio
          </p>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-white/70 text-invert lg:flex">
          {items.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-white/70 text-invert transition hover:border-accent sm:text-xs"
          >
            {theme === "dark" ? "Light" : "Dark"} Mode
          </button>
          <button
            onClick={onMenu}
            className="flex h-9 items-center justify-center rounded-full border border-white/10 px-3 text-xs text-white/70 text-invert lg:hidden"
            aria-label="Open menu"
          >
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}

function Sidebar({ items, active, open, onClose }) {
  return (
    <>
      <aside className="sidebar-shell fixed left-6 top-24 z-40 hidden h-[70vh] w-16 flex-col items-center justify-center gap-5 rounded-3xl border py-6 text-xs lg:flex">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`flex h-10 w-10 items-center justify-center rounded-2xl border transition ${
              active === item.id
                ? "border-accent bg-accent/20 text-accent"
                : "border-white/10 text-white/60 text-invert hover:border-accent"
            }`}
          >
            {item.label[0]}
          </a>
        ))}
      </aside>
      {open && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onClose}>
          <div
            className="sidebar-shell absolute right-0 top-0 h-full w-full max-w-xs border-l p-6 sm:w-72"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.3em] text-white/70 text-invert">
                Navigate
              </p>
              <button onClick={onClose} className="text-white/60">
                Close
              </button>
            </div>
            <div className="mt-6 flex flex-col gap-4 text-sm text-white/70 text-invert">
              {items.map((item) => (
                <a key={item.id} href={`#${item.id}`} onClick={onClose}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Section({ id, children }) {
  return (
    <motion.section
      id={id}
      data-section={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className="section-shell"
    >
      {children}
    </motion.section>
  );
}

export default App;
