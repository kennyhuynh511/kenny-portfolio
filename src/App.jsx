import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import './App.css'
import Coles from './assets/Memories/Coles.png'
import Jb from './assets/memories/JB.JPG'
import Mhp from './assets/memories/MHP.png'
import Mhp2 from './assets/memories/MHP-Khang.jpg'
import Grad from './assets/memories/MonashGrad.JPG'
import Portrait from './assets/Portrait.png'

import SwiftCal from './assets/projects/swift-incomecalculator.png'
import RougeGame from './assets/projects/java-rougegame.png'
import ReactRot from './assets/projects/react-rottencountdown.png'

import ColesLogo from './assets/logo/coleslogo.png';
import JbLogo from './assets/logo/jblogo.jpg';
import MhpLogo from './assets/logo/mhplogo.png';
import MonashLogo from './assets/logo/MonashLogo.jpg';

import Css from './assets/stack/css.png'
import Figma from './assets/stack/figma.png'
import Github from './assets/stack/github.png'
import Html from './assets/stack/html.png'
import Intellij from './assets/stack/intellij.png'
import Java from './assets/stack/java.png'
import Js from './assets/stack/JS.png'
import Python from './assets/stack/Python.png'
import React from './assets/stack/react.png'
import Sql from './assets/stack/sql.png'
import Swift from './assets/stack/swift.png'
import SwiftUI from './assets/stack/swiftui.png'
import FlexCarousel from './components/FlexCarousel';
import OrbitImages from './components/OrbitImages';
import Plasma from './components/Plasma';




const WORK_EMAIL = 'hnkworkmail.511@gmail.com';

const PAGES = [
  { label: 'Home', href: '#home' },
  { label: 'About me', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'My Skills', href: '#skills' },
  { label: 'Moments of Life', href: '#moments' },
];

const MEMORY = [
  { src: Grad, alt: 'A chrome sculpture', title: 'Monash Graduation' },
  { src: Coles, alt: 'A chrome sculpture', title: 'Coles Experiences' },
  { src: Jb, alt: 'A chrome sculpture', title: 'First day at JB Hi-Fi' },
  { src: Mhp, alt: 'A chrome sculpture', title: 'First year at Monash Human Power' },
  { src: Mhp2, alt: 'A chrome sculpture', title: 'Monash Human Power' }
];
const STACK = [
  Python,
  Java,
  Sql,
  Github,
  Figma,
  Intellij,
  Swift,
  SwiftUI,
  React,
  Html,
  Css,
  Js
];
const EDUCATION = [
  {
    logo: MonashLogo,
    role: 'Bachelor of Software Engineering (Honours)',
    school: 'Monash Univeristy',
    period: 'Jul 2022 – Jul 2026'
  },
]

const EXPERIENCES = [
  {
    logo: JbLogo,
    role: 'Saleperson',
    company: 'JB HIFI',
    period: 'Oct 2024 – Present',
    details: 'Support in-store customer, maintain POS performance'
  },
  {
    logo: ColesLogo,
    role: 'Store Infrastructure and Engineering Intern ',
    company: 'Coles Group',
    period: 'Jul 2025 – Nov 2025',
    details: 'Support Tech Strategy team, overlook IT Infrastructure performance'
  },
  {
    logo: MhpLogo,
    role: 'Software Team Member - Electrical team',
    company: 'Monash Human Power Engineeirng team',
    period: 'Oct 2024 – Mar 2025',
    details: 'Improved the Bike cloud storage performacne and cost'
  },
  {
    logo: MhpLogo,
    role: 'Wesbite Project Lead',
    company: 'Monash Human Power Engineeirng team',
    period: 'Jul 2023 – Oct 2024',
    details: 'Planned, built the team new website'
  },
  {
    logo: MhpLogo,
    role: 'Operation Team Lead',
    company: 'Monash Human Power Engineeirng team',
    period: 'Feb 2023 – Oct 2024',
    details: 'Leading the Operations team'
  }
];

const PROJECTS = [{
  photos: SwiftCal,
  title: 'Income Calculator App',
  stacks: ['Swift', 'SwiftUI'],
  details: 'This project focuses on calculating income for specific roles in retail.',
  link: 'https://github.com/kennyhuynh511/income_calculator'
},
{
  photos: RougeGame,
  title: 'Rouge Game',
  stacks: ['Java', 'Intellij'],
  details: 'This project focuses on creating a functional roguelike game where users control characters to kill monsters, collect weapons, and discover new maps.',
  link: 'https://github.com/kennyhuynh511/object-oriented_programming'
},
{
  photos: ReactRot,
  title: 'Rotten countdown',
  stacks: ['React', 'Bootstrap', 'Vite'],
  details: 'This project focuses on ensuring all foods and drinks would not be wasted.',
  link: 'https://kennyhuynh511.github.io/rottencountdown/'
}
]

const SKILLS = [
  "Communication",
  "Teamwork",
  "Debugging",
  "Problem Solving",
  "Attention to Detail",
  "Agile methodologies",

]

function App() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);
  const [activeHref, setActiveHref] = useState(PAGES[0]?.href ?? "");
  const isClickScrolling = useRef(false);
  const timeoutRef = useRef(null);

  // Copy the email function
  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(WORK_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = WORK_EMAIL;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  //Scroll+Click nav item highlight
  useEffect(() => {
    const sectionIds = PAGES.map((item) => item.href)
      .filter((href) => href?.startsWith("#"))
      .map((href) => href.slice(1));

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        // Accounts for top-6 (24px) + pill height (~42px with p-5)
        rootMargin: "-90px 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      clearTimeout(timeoutRef.current);
    };
  }, [PAGES]);

  const handleClick = (e, href) => {
    if (!href?.startsWith("#")) return;

    const target = document.getElementById(href.slice(1));
    if (!target) return;

    e.preventDefault();
    setActiveHref(href);

    // Avoid highlighting links in between during smooth scroll
    isClickScrolling.current = true;
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      isClickScrolling.current = false;
    }, 700);

    target.scrollIntoView({ behavior: "smooth" });
  };


  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center px-4">
      {/* Full-screen fixed background */}
      {/* Foreground content: each min-h-screen div is one full screen */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-black">
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
          <Plasma
            color="#3b82f6"
            speed={1}
            direction="forward"
            scale={1}
            twist={1}
            softness={0.5}
            shine={1}
            mouseInteractive
            wave={1}
            brightness={1}
            grain={0.04}
            quality={0.75}
            fade={0}
            opacity={1}
            intro
            lightMode={false}
          />
        </div>
      </div>

      <main className="relative z-30 w-full">
        <div className="fixed top-6 left-1/2 z-50 -translate-x-1/2">
          {/* NAV BAR */}
          <nav
            aria-label="Main navigation"
            className="w-[600px] h-[30px] rounded-3xl border border-white/10 bg-neutral-900/75 p-5 backdrop-blur-md md:max-w-[590px] flex items-center justify-between gap-6 text-sm"
          >
            {PAGES.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`rounded-full px-2 py-1 whitespace-nowrap transition-all duration-200 ${isActive
                      ? "bg-[#5e7bbf] font-medium text-white shadow-sm"
                      : "text-neutral-400 hover:bg-white/5 hover:text-white"
                    }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

        </div>
        {/* Screen 1: Landing page */}
        <div id="home" className="mx-auto grid min-h-screen w-full max-w-5xl grid-cols-1 items-center gap-8 px-6 py-12 md:grid-cols-2">
          {/* Section 1: Name, role, greeting, and copy work email button */}
          <div className="flex flex-col items-start gap-2 text-left">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#ffff]">
              Hi! I am Kenny Huynh
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-5xl font-bold tracking-tight text-white text-balance">
              Graduate Software Engineer
            </h1>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-grey/70">
              "Build software to change the world"
              <br></br> Always Learning, Confident, Passionate
            </p>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-md transition hover:border-[#4f7cff] hover:bg-white/15 active:scale-95"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#7aaae3]" />
                  <span>Contacted me at {WORK_EMAIL}</span>
                </>
              )}
            </button>
          </div>

          {/* Section 2: Portrait photo */}
          <div className="flex items-center justify-center">
            <img
              src={Portrait}
              alt="Kenny Huynh"
              className="max-h-[6000px] w-[6000px] max-w-sm rounded-2xl border border-white/10 object-cover shadow-2xl"
            />
          </div>
        </div>

        {/* Screen 2: About me */}
        <div
          id="about"
          className="flex min-h-screen w-full flex-col items-center justify-center gap-8 px-4 py-16 sm:px-8 md:justify-between md:pt-28 md:pb-16"
        >
          <h1 className="m-0 text-center text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            About me
          </h1>
          <div className="grid w-full grid-cols-2 items-center gap-8 md:my-auto md:grid-cols-2 md:gap-10">
            <div className="flex w-full items-center justify-center md:w-full">
              <div className="w-full rounded-3xl border border-white/10 bg-neutral-900/75 p-5 backdrop-blur-md md:max-w-[700px]">
                <h2 className="mb-3 w-full font-bold text-left text-base font-semibold text-white md:max-w-[800px]">
                  Who I am?</h2>
                <p className='text-sm'>
                  A passionate <b> Software Engineer </b> with a strong foundation in <b>Python</b>, <b>Java</b>, <b>React</b>, <b>SWIFT</b>, and <b>SQL</b>. My technical stacks includes <b>Figma</b>, <b>GitHub</b>, <b>NoSQL</b>, and <b>IntelliJ</b>, with a keen eye for usability and computer network.
                  <br></br> Throughout my journey, I’ve applied my skills in high-impact environments—from developing solutions with the Monash Human Power team to driving insights as a Tech Strategy Intern at Coles. I thrive on solving complex computational challenges and collaborating in dynamic teams.
                </p>

                <div className="flex flex-col gap-3 mt-6">
                  <h3 className="w-full text-left text-base font-semibold text-white md:max-w-[700px]">
                    Education</h3>
                  {EDUCATION.map(item => (
                    <div
                      key={item.school + item.role}
                      className="flex items-center gap-4 rounded-2xl border border-white/8 bg-neutral-950/80 p-4 transition hover:border-white/20"
                    >
                      {/* Left square letter/logo badge */}
                      <img
                        src={item.logo}
                        className="max-h-full w-[130px] max-w-sm rounded-2xl "
                      ></img>

                      {/* Right title + subtitle */}
                      <div className="min-w-0 text-left">
                        <p className="text-base font-semibold text-white">{item.role} </p>
                        <p className="mt-0.5 text-sm text-white/50">
                          {item.school} <span className="mx-1.5">•</span> {item.period}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <section className="flex w-full flex-col items-center md:w-full md:items-start">
              <h3 className="mb-3 w-full text-left text-base font-semibold text-white md:max-w-[700px]">
                Experiences
              </h3>
              <div className="rounded-3xl border border-white/10 bg-neutral-900/75 p-4 backdrop-blur-md">
                <div className="flex flex-col gap-3">
                  {EXPERIENCES.map(item => (
                    <div
                      key={item.company + item.role}
                      className="flex items-center gap-4 rounded-2xl border border-white/8 bg-neutral-950/80 p-4 transition hover:border-white/20"
                    >
                      {/* Left square letter/logo badge */}
                      <img
                        src={item.logo}
                        className="max-h-[55px] w-[55px] max-w-sm rounded-2xl "
                      ></img>

                      {/* Right title + subtitle */}
                      <div className="min-w-0 text-left">
                        <p className="text-base font-semibold text-white">{item.role} </p>
                        <p className="mt-0.5 text-sm text-white/50">
                          {item.company} <span className="mx-1.5">•</span> {item.period}
                        </p>
                        <p className="mt-0.5 text-sm text-white/50">
                          {item.details}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Screen 3: Projects */}
        <div id="projects" className="flex min-h-screen w-full flex-col items-center justify-center px-4">
          <h1 className="m-0 text-center text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Projects</h1>
          <div className="grid w-[65%] items-center gap-5 md:my-20 md:grid-cols-3 md:gap-3">
            {PROJECTS.map(item => (
              <div
                key={item.title}
                className="items-center gap-4 rounded-2xl bg-neutral-950/80 p-4 transition hover:border-white/20"
              >
                {/* Left square letter/logo badge */}
                <img
                  className="card-img-top w-100 d-block"
                  src={item.photos}
                  style={{ height: '192px', width: '100%', objectFit: 'cover', objectPosition: 'center' }}
                />

                {/* Right title + subtitle */}
                <div className="min-w-0 text-left">
                  <p className="mt-1 text-base font-semibold text-white">{item.title} </p>
                  <p className="mt-2 truncate text-sm text-white/50">
                    {item.stacks.join(' · ')}
                  </p>
                  <p className="mt-2 underline-offset-4">
                    {item.details}
                  </p>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 btn-link"
                  >
                    Open the project here
                  </a>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Screen 4: TechStack */}
        <div
          id="skills"
          className="flex min-h-screen w-full flex-col items-center justify-center gap-8 px-4 py-16 sm:px-8 md:justify-between md:pt-28 md:pb-16"
        >
          <h1 className="m-0 text-center text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            What I can do
          </h1>

          <div className="grid w-full grid-cols-1 items-center gap-8 md:my-auto md:grid-cols-2 md:gap-10">
            <div className="flex w-full items-center justify-center md:w-full">
              <OrbitImages
                images={STACK}
                shape="ellipse"
                radiusX={340}
                radiusY={80}
                rotation={-8}
                duration={50}
                itemSize={50}
                depth={0.6}
                showPath
                centerContent={<h3 className="m-0 text-xl font-semibold text-white sm:text-2xl">Tech Stack</h3>}
                radius={160}
                itemRadius={100}
                shadow={0.3}
                hoverScale={1.08}
                hoverSpeed={0.3}
                pathDash={0}
                direction="normal"
                easing="linear"
                fill
                alignToPath={false}
                draggable
                clickToFront
                paused={false}
                intro
              />
            </div>

            <section className="flex w-full flex-col items-center md:w-full md:items-start">
              <h3 className="mb-3 w-full text-left text-base font-semibold text-white md:max-w-[700px]">
                Skills
              </h3>
              <div className="w-full rounded-3xl border border-white/10 bg-neutral-900/75 p-5 backdrop-blur-md md:max-w-[700px]">
                <div className="flex flex-wrap gap-3">
                  {SKILLS.map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="rounded-full border border-white/10 bg-neutral-950/85 px-5 py-2.5 text-sm text-white/80 transition hover:border-white/25 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Screen end: Momments */}
        <div id="moments" className="flex min-h-screen w-full flex-col items-center justify-center px-4">
          <h1 className="m-0 text-center text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Moments of Life</h1>

          <div style={{ width: '100%', height: '500px', position: 'relative' }}>
            <FlexCarousel
              items={MEMORY}
              preset="liquid"
              intro="rise"
              cardHeight={0.6}
              gap={20}
              squeeze={0.5}
              focusOnClick
              captions
              fit="natural"
              radius={0}
              lensWidth={0.74}
              lensHeight={1.18}
              tilt={62}
              roundness={1}
              bend={0.34}
              reach={0.38}
              curl="twist"
              dispersion={0.45}
              liquid={0}
              followCursor={false}
              autoplay={false}
              interval={4}
              captureWheel={false}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
