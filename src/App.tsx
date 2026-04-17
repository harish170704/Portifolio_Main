import { motion } from "motion/react";
import { Github, Linkedin, Mail, Code2, GraduationCap, Briefcase, Award, ExternalLink, ChevronRight, Terminal, Globe, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function App() {
  return (
    <TooltipProvider>
      <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-blue-500/30 selection:text-blue-200">
        {/* Background Effects */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[130px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/5 blur-[100px] rounded-full" />
          {/* Grid Pattern Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        </div>

        {/* Navigation */}
        <nav className="fixed top-0 w-full z-50 glass border-none border-b border-white/5 py-4 px-6 backdrop-blur-md">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-display font-bold text-2xl tracking-tighter"
            >
              VH<span className="text-blue-500">.</span>
            </motion.div>
            <div className="hidden md:flex gap-8 items-center text-sm font-medium">
              {["Experience", "Projects", "Skills", "Achievements"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-blue-400 transition-colors uppercase tracking-widest text-[10px] font-bold">
                  {item}
                </a>
              ))}
              <Button size="sm" className="rounded-full shadow-lg shadow-blue-500/10 bg-blue-600 hover:bg-blue-500 text-white font-bold px-6" asChild>
                <a href="#contact">HIRE ME</a>
              </Button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-40 pb-20 px-6 overflow-hidden min-h-[90vh] flex items-center">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-xs font-bold tracking-widest uppercase mb-8">
                <Terminal className="w-3 h-3" /> Based in Hyderabad
              </div>
              <h1 className="font-display text-7xl md:text-9xl font-black tracking-tighter leading-[0.8] mb-8">
                VARANASI <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">HARISH</span>
              </h1>
              <p className="text-lg text-zinc-400 max-w-lg mb-10 leading-relaxed font-medium">
                Crafting high-performance full-stack applications with architectural precision. 
                Full-stack enthusiast specializing in <span className="text-zinc-100 italic">Spring Boot</span>, 
                <span className="text-zinc-100 italic"> React</span>, and <span className="text-zinc-100 italic">ML</span> environments.
              </p>
              <div className="flex flex-wrap gap-5">
                <Button size="lg" className="rounded-full px-10 h-14 text-md font-bold bg-blue-600 hover:bg-blue-500 shadow-2xl shadow-blue-600/20" asChild>
                  <a href="#projects">EXPLORE WORK</a>
                </Button>
                <div className="flex gap-3">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="icon" className="rounded-full w-14 h-14 border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 hover:scale-110 transition-all" asChild>
                        <a href="https://github.com/harish170704" target="_blank" referrerPolicy="no-referrer">
                          <Github className="w-6 h-6" />
                        </a>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>GitHub</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="icon" className="rounded-full w-14 h-14 border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 hover:scale-110 transition-all" asChild>
                        <a href="https://www.linkedin.com/in/varanasi-harish" target="_blank" referrerPolicy="no-referrer">
                          <Linkedin className="w-6 h-6" />
                        </a>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>LinkedIn</TooltipContent>
                  </Tooltip>
                </div>
              </div>
            </motion.div>
            
            <div className="relative perspective-[1000px] hidden lg:block">
              <motion.div 
                initial={{ opacity: 0, rotateY: -30, rotateX: 10 }}
                animate={{ opacity: 1, rotateY: -10, rotateX: 5 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="relative z-10 glass rounded-[2.5rem] p-12 aspect-square flex items-center justify-center overflow-hidden border-zinc-800 shadow-[0_0_100px_-20px_rgba(37,99,235,0.15)] group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="text-center relative">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                    className="absolute inset-[-40px] border border-zinc-800/50 border-dashed rounded-full"
                  />
                  <Code2 className="w-40 h-40 text-blue-500/60 mx-auto mb-8 drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]" />
                  <div className="font-display font-black text-3xl tracking-tighter opacity-70 uppercase">&lt; DEVELOPER /&gt;</div>
                </div>
              </motion.div>
              {/* Floating element for CGPA */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 glass p-6 rounded-3xl z-20 shadow-2xl border-zinc-800 bg-zinc-900/90 backdrop-blur-2xl"
              >
                <div className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-black mb-1">GRADUATION CGPA</div>
                <div className="text-4xl font-display font-black text-emerald-400 tracking-tighter">8.64</div>
              </motion.div>
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 glass p-6 rounded-3xl z-20 shadow-2xl border-zinc-800 bg-zinc-900/90 backdrop-blur-2xl"
              >
                <div className="text-blue-500 flex items-center gap-3">
                  <Award className="w-6 h-6" />
                  <span className="font-black font-display text-xl tracking-tighter uppercase whitespace-nowrap">Global Top 300</span>
                </div>
                <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">IEEE Xtreme Rank</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 border-l-4 border-emerald-500 pl-8">
              <div className="max-w-2xl">
                <Badge className="bg-emerald-500/10 text-emerald-400 border-none mb-4 px-4 py-1.5 font-bold tracking-[.2em]">COLLEGE & GLOBAL RECOGNITION</Badge>
                <h2 className="font-display text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-tight uppercase">Key <br /> Achievements.</h2>
                <p className="text-zinc-400 text-lg leading-relaxed">Recognized for excellence in competitive programming and technical training across global and local platforms.</p>
              </div>
              <Button size="lg" variant="outline" className="h-16 rounded-2xl border-zinc-800 bg-zinc-900/50 px-8 hover:bg-zinc-800 group" asChild>
                <a href="https://leetcode.com/u/varanasiharish290/" target="_blank" referrerPolicy="no-referrer">
                  <span className="font-bold tracking-tight">LEETCODE PROFILE</span> 
                  <ExternalLink className="ml-3 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { 
                  icon: <Terminal className="w-7 h-7 text-yellow-500" />, 
                  title: "IEEE XTREME", 
                  stat: "Rank < 300", 
                  desc: "Global competitive programming competition achievement.",
                  color: "bg-yellow-500/10" 
                },
                { 
                  icon: <Globe className="w-7 h-7 text-blue-500" />, 
                  title: "DSA TRAINING", 
                  stat: "Top Performer", 
                  desc: "Smart Interviews High Performance DSA Training (Apr 2025).",
                  color: "bg-blue-500/10" 
                },
                { 
                  icon: <Palette className="w-7 h-7 text-emerald-500" />, 
                  title: "CODEATHON", 
                  stat: "Runner-up", 
                  desc: "Annual coding challenge at Geethanjali College (2025).",
                  color: "bg-emerald-500/10" 
                },
                { 
                  icon: <Code2 className="w-7 h-7 text-orange-500" />, 
                  title: "LEETCODE", 
                  stat: "650+ Solved", 
                  desc: "Consistency in problem-solving and algorithmic complexity.",
                  color: "bg-orange-500/10",
                  link: "https://leetcode.com/u/varanasiharish290/"
                }
              ].map((item, idx) => (
                <Card key={idx} className="glass border-zinc-800/50 bg-zinc-900/40 hover:bg-zinc-900/80 transition-all duration-500 group relative">
                  <CardContent className="p-10">
                    <div className={`p-4 ${item.color} rounded-2xl w-fit mb-8 group-hover:scale-110 transition-transform`}>
                      {item.icon}
                    </div>
                    <div className="text-[10px] text-zinc-500 uppercase tracking-[0.3em] font-black mb-2">{item.title}</div>
                    <div className="text-3xl font-display font-black mb-4 tracking-tighter uppercase">{item.stat}</div>
                    <p className="text-sm text-zinc-500 leading-relaxed font-medium mb-6">{item.desc}</p>
                    {item.link && (
                      <a 
                        href={item.link} 
                        target="_blank" 
                        referrerPolicy="no-referrer"
                        className="text-[10px] font-black tracking-widest text-orange-500 hover:text-orange-400 transition-colors uppercase flex items-center gap-2"
                      >
                        LEETCODE PROFILE <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-32 px-6 bg-zinc-900/30">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-5xl md:text-7xl font-black tracking-tighter mb-20 text-center uppercase">Professional Path.</h2>
            <div className="space-y-16 relative">
              <div className="absolute left-0 md:left-1/2 top-4 bottom-4 w-px bg-zinc-800" />
              
              <motion.div 
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -50 }}
                viewport={{ once: true }}
                className="relative md:w-1/2 md:pr-16 md:ml-auto"
              >
                <div className="absolute -left-[44px] md:-left-[20px] md:translate-x-1/2 top-0 w-10 h-10 rounded-full glass border-zinc-700 flex items-center justify-center bg-zinc-900 z-10 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                  <Briefcase className="w-5 h-5 text-blue-500" />
                </div>
                <div className="glass p-10 rounded-[2rem] border-zinc-800/50 group hover:border-blue-500/30 transition-colors">
                  <div className="flex flex-col gap-2 mb-6">
                    <Badge className="w-fit bg-blue-500/10 text-blue-400 font-black tracking-widest text-[10px] uppercase border-none">INTERNSHIP</Badge>
                    <h3 className="text-3xl font-display font-black tracking-tighter uppercase">Machine Learning Intern</h3>
                    <div className="flex flex-wrap items-center gap-x-4 text-zinc-400 text-sm font-bold opacity-80 uppercase tracking-widest">
                      <span className="text-blue-500">Cantilever Labs</span>
                      <span>May 2024 – Jun 2024</span>
                    </div>
                  </div>
                  <ul className="space-y-4 text-zinc-500 text-md font-medium">
                    <li className="flex gap-4">
                      <ChevronRight className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                      Built a medicinal recommendation system utilizing predictive ML models.
                    </li>
                    <li className="flex gap-4">
                      <ChevronRight className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                      Engineered a Flask-based backend architecture for high performance.
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display text-5xl md:text-7xl font-black tracking-tighter mb-20 uppercase">Core Projects.</h2>
            
            <div className="grid gap-12">
              {/* Project 1: Bridging Silence */}
              <Card className="glass border-zinc-800/50 bg-zinc-900/40 rounded-[3rem] overflow-hidden relative group">
                <div className="absolute top-0 right-0 p-20 opacity-[0.03] group-hover:opacity-[0.07] transition-all pointer-events-none duration-700">
                  <Terminal className="w-80 h-80 -rotate-12" />
                </div>
                <CardContent className="p-12 md:p-20 relative">
                  <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                    >
                      <div className="inline-flex gap-2 items-center text-[10px] font-black tracking-[0.3em] uppercase text-blue-400 mb-8">
                         <div className="w-4 h-[2px] bg-blue-500" /> FEATURED WORK
                      </div>
                      <h3 className="text-5xl md:text-6xl font-display font-black mb-8 tracking-tighter leading-tight uppercase">BRIDGING SILENCE</h3>
                      <p className="text-xl text-zinc-400 mb-10 leading-relaxed font-medium">
                        An inclusive communication ecosystem designed to break barriers. It enables seamless real-time interaction 
                        between visually impaired and standard users through intelligent voice-text bridges.
                      </p>
                      <div className="flex flex-wrap gap-3 mb-12">
                        {["REACT.JS", "SPRING BOOT", "WEBSOCKET", "MONGODB"].map(tag => (
                          <span key={tag} className="px-4 py-2 rounded-xl bg-zinc-800/50 border border-zinc-700/50 text-zinc-400 text-[10px] font-black tracking-widest">{tag}</span>
                        ))}
                      </div>
                      <Button className="h-16 rounded-[1.25rem] px-10 bg-white text-black hover:bg-white/90 font-black text-xs tracking-[0.2em] group" asChild>
                        <a href="https://github.com/harish170704/Bridging-Silence" target="_blank" referrerPolicy="no-referrer">
                          VIEW ON GITHUB <Github className="ml-3 w-5 h-5 group-hover:scale-110 transition-transform" />
                        </a>
                      </Button>
                    </motion.div>
                    <div className="space-y-4">
                      {[
                        { title: "ASYNC ENGINE", desc: "WebSocket driven high-frequency message bus.", color: "bg-blue-500" },
                        { title: "VOICE BRIDGE", desc: "Proprietary voice-to-text processing pipeline.", color: "bg-emerald-500" },
                        { title: "SCALE STACK", desc: "NoSQL architecture built for millions of messages.", color: "bg-purple-500" }
                      ].map((feat, idx) => (
                        <motion.div 
                          key={idx}
                          whileHover={{ x: 10 }}
                          className="glass p-8 rounded-3xl border-zinc-800/50 bg-zinc-900/60 transition-all cursor-default"
                        >
                          <h4 className="font-display font-black text-xl flex items-center gap-4 mb-2 tracking-tighter uppercase">
                            <div className={`w-3 h-3 rounded-full ${feat.color} shadow-[0_0_10px_currentColor]`} />
                            {feat.title}
                        </h4>
                        <p className="text-sm text-zinc-500 font-bold uppercase tracking-widest leading-relaxed">{feat.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Project 2: Medicinal Recommendation */}
              <Card className="glass border-zinc-800/50 bg-zinc-900/40 rounded-[3rem] overflow-hidden relative group">
                <div className="absolute top-0 left-0 p-20 opacity-[0.03] group-hover:opacity-[0.07] transition-all pointer-events-none duration-700">
                  <Globe className="w-80 h-80 rotate-12" />
                </div>
                <CardContent className="p-12 md:p-20 relative text-right lg:text-left">
                  <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div className="space-y-4 order-2 lg:order-1">
                      {[
                        { title: "PREDICTIVE ML", desc: "Custom models for medicinal & diet forecasting.", color: "bg-yellow-500" },
                        { title: "FLASK API", desc: "High-performance REST backend for data serving.", color: "bg-blue-400" },
                        { title: "USER CENTRIC", desc: "Intuitive UI designed for patient accessibility.", color: "bg-red-400" }
                      ].map((feat, idx) => (
                        <motion.div 
                          key={idx}
                          whileHover={{ x: -10 }}
                          className="glass p-8 rounded-3xl border-zinc-800/50 bg-zinc-900/60 transition-all cursor-default"
                        >
                          <h4 className="font-display font-black text-xl flex items-center justify-end lg:justify-start gap-4 mb-2 tracking-tighter uppercase">
                            <div className={`w-3 h-3 rounded-full ${feat.color} shadow-[0_0_10px_currentColor]`} />
                            {feat.title}
                          </h4>
                          <p className="text-sm text-zinc-500 font-bold uppercase tracking-widest leading-relaxed">{feat.desc}</p>
                        </motion.div>
                      ))}
                    </div>
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="order-1 lg:order-2"
                    >
                      <div className="inline-flex gap-2 items-center text-[10px] font-black tracking-[0.3em] uppercase text-emerald-400 mb-8">
                         MACHINE LEARNING <div className="w-4 h-[2px] bg-emerald-500" />
                      </div>
                      <h3 className="text-5xl md:text-6xl font-display font-black mb-8 tracking-tighter leading-tight uppercase">MEDICINAL RECOMMENDER</h3>
                      <p className="text-xl text-zinc-400 mb-10 leading-relaxed font-medium">
                        A health-tech solution providing intelligent medicine and diet suggestions. 
                        Combines predictive modeling with a robust Flask backend to enhance patient care.
                      </p>
                      <div className="flex flex-wrap gap-3 justify-end lg:justify-start mb-12">
                        {["PYTHON", "FLASK", "SCIKIT-LEARN", "PANDAS"].map(tag => (
                          <span key={tag} className="px-4 py-2 rounded-xl bg-zinc-800/50 border border-zinc-700/50 text-zinc-400 text-[10px] font-black tracking-widest">{tag}</span>
                        ))}
                      </div>
                      <Button className="h-16 rounded-[1.25rem] px-10 bg-emerald-500 text-black hover:bg-emerald-400 font-black text-xs tracking-[0.2em] group" asChild>
                        <a href="https://github.com/harish170704/Medicinal-Recommendation-System1" target="_blank" referrerPolicy="no-referrer">
                          VIEW ON GITHUB <Github className="ml-3 w-5 h-5 group-hover:rotate-12 transition-transform" />
                        </a>
                      </Button>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 px-6 bg-zinc-900/20">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display text-5xl md:text-7xl font-black tracking-tighter mb-20 uppercase">Stack Mastery.</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {[
                { name: "Java", category: "Language" },
                { name: "Python", category: "Language" },
                { name: "Spring Boot", category: "Framework" },
                { name: "React.js", category: "Frontend" },
                { name: "MySQL", category: "DB" },
                { name: "MongoDB", category: "DB" },
                { name: "Git", category: "Tool" },
                { name: "DSA", category: "Engine" },
                { name: "REST", category: "Protocol" },
                { name: "WebSockets", category: "Real-time" },
              ].map((skill, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5, borderColor: "rgba(59,130,246,0.3)" }}
                  className="glass p-8 rounded-[2rem] text-center border-zinc-800/50 bg-zinc-900/40 cursor-default group"
                >
                  <div className="text-[9px] uppercase tracking-[0.3em] font-black text-zinc-600 mb-3 group-hover:text-blue-400 transition-colors">
                    {skill.category}
                  </div>
                  <div className="font-display font-black text-lg tracking-tight uppercase">{skill.name}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Footer */}
        <footer id="contact" className="py-40 px-6 border-t border-zinc-900 relative overflow-hidden">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-blue-600/10 blur-[180px] -z-10 rounded-full opacity-30" />
          <div className="max-w-5xl mx-auto text-center">
             <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass border-zinc-800 text-zinc-500 text-xs font-bold tracking-[0.2em] mb-12 uppercase">
               READY TO CONNECT?
             </div>
            <h2 className="font-display text-7xl md:text-9xl font-black tracking-tighter mb-12 leading-[0.85] uppercase">
              LET'S BUILD <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-emerald-400">THE FUTURE.</span>
            </h2>
            
            {/* Contact Information */}
            <div className="mb-20 grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              <div className="glass p-6 rounded-3xl border-zinc-800/50 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center">
                   <Mail className="w-6 h-6 text-blue-500" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-black tracking-widest text-zinc-500 uppercase">EMAIL</div>
                  <div className="font-bold text-sm">varanasiharish290@gmail.com</div>
                </div>
              </div>
              <div className="glass p-6 rounded-3xl border-zinc-800/50 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                   <Terminal className="w-6 h-6 text-emerald-500" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-black tracking-widest text-zinc-500 uppercase">PHONE</div>
                  <div className="font-bold text-sm">+91 8121653847</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-24">
              <Button size="lg" className="rounded-full px-16 h-20 text-xl font-black bg-blue-600 hover:bg-blue-500 text-white shadow-[0_20px_50px_rgba(37,99,235,0.3)] group tracking-tight" asChild>
                <a href="mailto:varanasiharish290@gmail.com">
                  SAY HELLO
                  <Mail className="ml-4 w-6 h-6 group-hover:scale-125 transition-transform" />
                </a>
              </Button>
              <div className="flex gap-4">
                <Button variant="outline" size="lg" className="rounded-full w-20 h-20 border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800" asChild>
                  <a href="https://www.linkedin.com/in/varanasi-harish" target="_blank" referrerPolicy="no-referrer">
                    <Linkedin className="w-8 h-8" />
                  </a>
                </Button>
                <Button variant="outline" size="lg" className="rounded-full w-20 h-20 border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800" asChild>
                  <a href="https://github.com/harish170704" target="_blank" referrerPolicy="no-referrer">
                    <Github className="w-8 h-8" />
                  </a>
                </Button>
              </div>
            </div>
            
            <div className="pt-20 border-t border-zinc-900/50 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black tracking-[0.3em] text-zinc-600 uppercase">
              <p>© 2026 VARANASI HARISH — ENGINEERED WITH PASSION</p>
              <div className="flex gap-12">
                <a href="https://leetcode.com/u/varanasiharish290/" target="_blank" referrerPolicy="no-referrer" className="hover:text-blue-500 transition-colors">LEETCODE</a>
                <a href="https://github.com/harish170704" target="_blank" className="hover:text-blue-500 transition-colors">GITHUB</a>
                <a href="#" className="hover:text-blue-500 transition-colors">RESUME</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  );
}
