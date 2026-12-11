"use client"

import { useState, useRef, type ReactNode } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { SectionContainer, SectionHeader } from "@/components/ui/section-container"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useToast } from "@/components/ui/use-toast"
import { cn } from "@/lib/utils"
import { useIsClient } from "@/hooks/use-is-client"
import { ErrorBoundary } from "@/components/error-boundary"
import {
  ExternalLink,
  Calendar,
  Users,
  ChevronRight as ChevronIcon,
  X,
} from "lucide-react"
import { siGithub } from "simple-icons"

export interface Project {
  id: number
  title: string
  category: "ai" | "web" | "data" | "audio" | "research"
  description: string
  longDescription: string
  technologies: string[]
  imageUrl?: string
  demoUrl?: string
  githubUrl?: string
  color?: string
  featured?: boolean
  completed: string
  teamSize: number
  difficulty?: number
  inProgress?: boolean
  achievements: string[]
  implementationDetails?: string
  challenges?: string
}

// Project data
const projects: Project[] = [
  {
    id: 8,
    title: "AgentHUB – AI Agent Orchestration Platform",
    category: "ai",
    description:
      "Visual multi-agent workflow builder with 14 node types and real-time execution monitoring.",
    longDescription:
      "AgentHUB lets users build, run, and monitor multi-agent workflows on a visual canvas with 14 node types.",
    technologies: ["Next.js 16", "React 19", "TypeScript", "XYFlow", "MCP", "PostgreSQL"],
    githubUrl: "https://github.com/Mentrauz/AgentHUB",
    demoUrl: "https://agenthub-seven-rouge.vercel.app/",
    featured: true,
    completed: "May 2026 - October 2026",
    teamSize: 1,
    difficulty: 5,
    achievements: [
      "Designed a graph execution runtime spanning 22 API groups with state machines, Server-Sent Events (SSE), retries, cancellation, validation, and execution replay.",
      "Enabled integration with 500+ Model Context Protocol (MCP) servers and 2,500+ OpenAPI APIs through tool discovery, schema validation, API imports, and multi-stage tool composition.",
      "Improved reliability with multi-provider LLM routing, multimodal retrieval-augmented generation (RAG), human-in-the-loop safeguards, role-based access control, and audit logging. The platform has 630+ passing tests across 83 suites.",
    ],
    implementationDetails:
      "An XYFlow canvas built with Next.js 16, React 19, and TypeScript connects to a state-machine runtime. PostgreSQL persists workflow data, and Server-Sent Events stream execution updates.",
    challenges:
      "Running visual graphs reliably required keeping the canvas in sync with asynchronous execution and handling retries, cancellation, and replay. External tool integrations use schema validation before tools can be composed into workflows.",
  },
  {
    id: 1,
    title: "OpenRoll – AI Payroll Copilot",
    category: "ai",
    description:
      "AI payroll copilot for natural-language lookup, employee onboarding, and statutory compliance.",
    longDescription:
      "OpenRoll uses Gemini function calling to answer payroll questions in natural language. It also supports employee onboarding, statutory compliance, PDF and Excel reporting, and approval workflows.",
    technologies: ["Next.js", "Gemini AI", "TypeScript", "MongoDB", "NextAuth", "Surepass KYC", "REST APIs"],
    demoUrl: "https://payroll.soumyasingh.site/",
    githubUrl: "https://github.com/Mentrauz/OpenRoll",
    featured: true,
    completed: "September 2024 - May 2026",
    teamSize: 1,
    difficulty: 5,
    achievements: [
      "Cut payroll lookup time by 70% using Gemini function calling and natural-language queries.",
      "Reduced employee onboarding time by 60% using REST APIs, role-based access control, NextAuth authentication, MongoDB, and Surepass KYC verification.",
      "Automated EPF, ESIC, LWF, and professional tax compliance alongside PDF and Excel reporting and approval workflows, saving 70% of manual compliance effort.",
      "Reduced page response time by 10% through memoization, code splitting, and server-side data handling in React and Next.js.",
    ],
    implementationDetails:
      "Gemini function calling connects natural-language requests to payroll operations. The application uses NextAuth for authentication, role-based permissions for access control, and MongoDB for persistence.",
    challenges:
      "Employee onboarding includes identity verification through Surepass. Payroll compliance covers EPF, ESIC, LWF, and professional tax, with approval workflows and PDF and Excel reporting.",
  },
  {
    id: 3,
    title: "Frontend Demo",
    category: "web",
    description: "A frontend demo",
    longDescription:
      "A frontend demo showcasing the power of React, Next.js, and Tailwind CSS",
    technologies: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Shadcn UI"],
    imageUrl: "/uix.png",
    demoUrl: "https://simple-frontend-liart.vercel.app/",
    githubUrl: "#",
    featured: false,
    completed: "October 2024",
    teamSize: 1,
    difficulty: 1,
    achievements: [
      "Built a polished frontend showcase using React, Next.js, and Tailwind CSS",
      "Demonstrated component composition and responsive layout techniques",
      "Used TypeScript for type safety across all components",
      "Integrated Shadcn UI components for accessible, consistent design",
    ],
  },
  // {
  //   id: 3,
  //   title: "Website Development",
  //   category: "web",
  //   description: "Designed the website for Chowdeshwari Catering",
  //   longDescription:
  //     "User friendly and professional design that perfectly meets clent's and user's expectations",
  //   technologies: ["NextJs", "Tailwind", "NodeJs"],
  //   imageUrl: "/urbaneats.png",
  //   demoUrl: "https://urban-eats-catering.vercel.app/",
  //   githubUrl: "https://github.com/Mentrauz/urban-eats-catering",
  //   color: "from-green-600 to-teal-600",
  //   featured: false,
  //   completed: "2024",
  //   teamSize: 1,
  //   difficulty: 2,
  //   achievements: [
  //     "User Friendly UI",
  //     "Smooth and consistent Experience throughout the website",
  //     "Easy display of all the information",
  //   ],
  // },
  // {
  //   id: 4,
  //   title: "Payroll System",
  //   category: "web",
  //   description: "Web application for managing Payroll",
  //   longDescription:
  //     "A full-stack web application that streamlines the process of generating payroll for employees and also provides a dashboard for HR to manage employees edit and maintain data and also to make it easier for the company to manage large database",
  //   technologies: ["Next.js", "MongoDB", "TypeScript", "NextAuth"],
  //   imageUrl: "/tms.png",
  //   demoUrl: "https://tmsgroups.in/",
  //   // githubUrl: "https://tmsgroups.in/",
  //   color: "from-amber-600 to-orange-600",
  //   featured: false,
  //   completed: "2024",
  //   teamSize: 1,
  //   difficulty: 4,
  //   achievements: [
  //     "Built a full-stack application with Next.js and MongoDB",
  //     "Implemented secure authentication and authorization",
  //     "Self Hosted using Cloudflare Routing and Zeroday protection",
  //   ],
  // },
  // {
  //   id: 5,
  //   title: "Wikipedia Connection Finder",
  //   category: "network",
  //   description: "Tool for finding the shortest path between any two Wikipedia articles through hyperlinks.",
  //   longDescription:
  //     "An application that analyzes the network structure of Wikipedia to find the shortest path between any two articles. The tool uses graph theory algorithms to navigate through the complex web of hyperlinks.",
  //   technologies: ["Python", "NetworkX", "Flask", "MongoDB", "D3.js"],
  //   imageUrl: "/placeholder.svg?height=600&width=800",
  //   demoUrl: "#",
  //   githubUrl: "https://github.com/Mentrauz",
  //   color: "from-blue-600 to-cyan-600",
  //   featured: false,
  //   completed: "2022",
  //   teamSize: 1,
  //   difficulty: 3,
  //   achievements: [
  //     "Implemented graph algorithms to find shortest paths between Wikipedia articles",
  //     "Created a web interface with Flask and D3.js",
  //     "Optimized performance for large-scale graph traversal",
  //     "Built a caching system with MongoDB for faster results",
  //   ],
  // },
  // {
  //   id: 6,
  //   title: "NYC Education Analytics",
  //   category: "data",
  //   description: "Data analysis and visualization platform for NYC public school performance metrics.",
  //   longDescription:
  //     "A comprehensive data analysis platform that processes and visualizes performance metrics from NYC public schools. The system includes predictive models for identifying at-risk students and schools that need additional resources.",
  //   technologies: ["Python", "Pandas", "Scikit-learn", "Tableau", "R"],
  //   imageUrl: "/placeholder.svg?height=600&width=800",
  //   demoUrl: "#",
  //   githubUrl: "https://github.com/Mentrauz",
  //   color: "from-indigo-600 to-blue-600",
  //   featured: false,
  //   completed: "2022",
  //   teamSize: 4,
  //   difficulty: 4,
  //   achievements: [
  //     "Analyzed NYC public school data to identify performance patterns",
  //     "Built predictive models for student success with Scikit-learn",
  //     "Created interactive visualizations with Tableau",
  //     "Presented findings to education stakeholders",
  //   ],
  // },
]

// activity is a server-rendered block (GitHub contributions) shown under the project grid
export default function RedesignedProjects({ activity }: { activity?: ReactNode }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { toast } = useToast()
  const isClient = useIsClient()
  const scrollRef = useRef<HTMLDivElement>(null)

  const handleDemoClick = (url: string) => {
    if (!isClient) return
    toast({
      title: "Demo Link",
      description: "Opening demo in a new tab...",
      duration: 3000,
    })
    window.open(url, "_blank")
  }

  return (
    <SectionContainer id="projects" className="relative">
      {/* Background decorative elements - improved for light mode */}
      <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-gradient-to-br from-primary/10 to-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-gradient-to-br from-primary/10 to-primary/5 rounded-full blur-3xl -z-10" />

      <SectionHeader
        title="Project Portfolio"
      />

      <ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {projects.map((project, index) => (
              <ErrorBoundary key={project.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ProjectCard
                    project={project}
                    onSelect={() => {
                      setSelectedProject(project)
                      setIsDialogOpen(true)
                    }}
                  />
                </motion.div>
              </ErrorBoundary>
            ))}
          </AnimatePresence>
        </div>
      </ScrollReveal>

      {activity}

      {/* Project details dialog - improved for light mode */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90svh] overflow-hidden p-0 w-[calc(100vw-1rem)] sm:w-[95vw] bg-background/95 backdrop-blur-sm border-border/50 shadow-xl [&>button]:hidden">
          {selectedProject && (
            <div className="flex flex-col h-full max-h-[90svh]">
              <DialogHeader className="px-4 sm:px-6 pt-4 sm:pt-6 pb-2 border-b border-border/20">
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap gap-2 items-center mb-2">
                      <Badge className="bg-primary/15 text-primary border-primary/30 font-medium">
                        {selectedProject.category === "ai"
                          ? "AI & Machine Learning"
                          : selectedProject.category === "web"
                            ? "Web Development"
                            : selectedProject.category === "data"
                              ? "Data Science"
                              : selectedProject.category === "audio"
                                ? "Audio & Voice Tech"
                                : "Research"}
                      </Badge>
                      {selectedProject.inProgress && (
                        <Badge className="px-3 py-1 text-xs font-medium rounded-full bg-orange-500/20 text-orange-500 border-orange-500/30">
                          Work in Progress
                        </Badge>
                      )}
                    </div>
                    <DialogTitle className="text-xl sm:text-2xl text-foreground">{selectedProject.title}</DialogTitle>
                    <DialogDescription className="mt-2 text-sm text-foreground/80 font-medium">{selectedProject.description}</DialogDescription>
                  </div>
                  <div className="flex items-center justify-end">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-accent rounded-full"
                      onClick={() => setIsDialogOpen(false)}
                    >
                      <X className="h-4 w-4" />
                      <span className="sr-only">Close</span>
                    </Button>
                  </div>
                </div>
              </DialogHeader>

              <Tabs defaultValue="overview" className="flex-1 overflow-hidden">
                <div className="px-4 sm:px-6 border-b border-border/20 overflow-x-auto">
                  <TabsList className="justify-start rounded-none bg-transparent h-10 w-max">
                    <TabsTrigger value="overview" className="text-sm text-foreground/80 data-[state=active]:text-foreground font-medium">
                      Overview
                    </TabsTrigger>
                    <TabsTrigger value="details" className="text-sm text-foreground/80 data-[state=active]:text-foreground font-medium">
                      Details
                    </TabsTrigger>
                  </TabsList>
                </div>

                <div
                  ref={scrollRef}
                  data-lenis-prevent
                  className="p-4 sm:p-6 overflow-y-auto max-h-[calc(90svh-220px)] sm:max-h-[calc(90svh-200px)] overscroll-contain touch-pan-y custom-scrollbar"
                  style={{ scrollBehavior: 'smooth' }}
                  onWheel={(e) => {
                    // Prevent scroll from bubbling to parent
                    e.stopPropagation()
                  }}
                >
                  <TabsContent value="overview" className="mt-0 min-h-0">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2">
                        <h4 className="text-lg font-semibold mb-3 text-foreground">Project Details</h4>
                        <p className="mb-6 text-sm sm:text-base text-foreground/80 font-medium">{selectedProject.longDescription}</p>

                        <h4 className="text-lg font-semibold mb-3 text-foreground">Key Achievements</h4>
                        <ul className="space-y-2 mb-6">
                          {selectedProject.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5 flex-shrink-0">
                                <span className="text-xs text-primary font-bold">✓</span>
                              </div>
                              <span className="text-sm sm:text-base text-foreground/80 font-medium">{achievement}</span>
                            </li>
                          ))}
                        </ul>

                        <h4 className="text-lg font-semibold mb-3 text-foreground">Technologies</h4>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {selectedProject.technologies.map((tech, index) => (
                            <Badge key={index} variant="secondary" className="bg-muted/80 text-foreground/90 border border-border/30 font-medium">
                              {tech}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-3 mt-6">
                          {selectedProject.demoUrl && (
                            <Button
                              variant="default"
                              className="gap-2 shadow-md hover:shadow-lg transition-all duration-200 font-medium"
                              onClick={() => handleDemoClick(selectedProject.demoUrl as string)}
                            >
                              <ExternalLink className="h-4 w-4" />
                              Live Demo
                            </Button>
                          )}
                          {selectedProject.githubUrl && (
                            <Button variant="outline" className="gap-2 bg-background/70 border-border/50 text-foreground shadow-sm hover:shadow-md transition-all duration-200 font-medium" asChild>
                              <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer">
                                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                  <path d={siGithub.path} />
                                </svg>
                                GitHub
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>

                      <div className="bg-muted/30 rounded-lg p-4 border border-border/30">
                        <h4 className="text-lg font-semibold mb-3 text-foreground">Project Info</h4>
                        <div className="space-y-4">
                          <div className="flex flex-col">
                            <span className="text-sm text-foreground/70 font-medium">Completed</span>
                            <span className="text-foreground font-medium">{selectedProject.completed}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm text-foreground/70 font-medium">Team Size</span>
                            <span className="text-foreground font-medium">{selectedProject.teamSize} people</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="details" className="mt-0 min-h-0">
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-semibold mb-2 text-foreground">Project Description</h4>
                        <p className="text-sm sm:text-base text-foreground/80 font-medium">{selectedProject.longDescription}</p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-2 text-foreground">Implementation Details</h4>
                        <p className="text-sm sm:text-base text-foreground/80 font-medium">
                          {selectedProject.implementationDetails ||
                            `This project was implemented using ${selectedProject.technologies.join(", ")}. The development process involved careful planning, iterative development, and rigorous testing to ensure high-quality results.`}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-2 text-foreground">Challenges & Solutions</h4>
                        <p className="text-sm sm:text-base text-foreground/80 font-medium">
                          {selectedProject.challenges ||
                            `During development, we encountered several challenges including performance optimization, scalability concerns, and integration complexities. These were addressed through innovative approaches and best practices in software engineering.`}
                        </p>
                      </div>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </SectionContainer>
  )
}

interface ProjectCardProps {
  project: Project
  onSelect: () => void
}

function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <Card
      className="relative overflow-hidden h-full bg-card/80 backdrop-blur-sm border border-border/50 shadow-md hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:border-primary/20 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      onClick={onSelect}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${project.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onSelect()
        }
      }}
    >
      <CardContent className="flex h-full flex-col p-6 bg-card/50">
        <div className="flex items-center gap-2 mb-3">
          <Badge
            className={cn(
              "px-3 py-1 text-xs font-medium rounded-full",
              project.category === "web"
                ? "bg-blue-500/20 text-blue-500 border-blue-500/30"
                : project.category === "ai"
                  ? "bg-purple-500/20 text-purple-500 border-purple-500/30"
                  : "bg-green-500/20 text-green-500 border-green-500/30"
            )}
          >
            {project.category === "ai"
              ? "AI & ML"
              : project.category === "web"
                ? "Web Dev"
                : project.category === "data"
                  ? "Data Science"
                  : project.category === "audio"
                    ? "Audio"
                    : "Research"}
          </Badge>
        </div>

        <h3 className="text-base sm:text-lg font-semibold mb-2 text-foreground flex items-start gap-2 group-hover:text-primary transition-colors">
          {project.title}
          <ChevronIcon className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors" />
        </h3>

        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 4).map((tech, i) => (
            <Badge key={i} variant="secondary" className="text-xs bg-muted/60 text-foreground/80 border-none">
              {tech}
            </Badge>
          ))}
          {project.technologies.length > 4 && (
            <Badge variant="secondary" className="text-xs bg-muted/60 text-foreground/80 border-none">
              +{project.technologies.length - 4} more
            </Badge>
          )}
        </div>

        <div className="flex flex-col gap-2 text-xs text-muted-foreground mt-auto sm:flex-row sm:justify-between sm:items-center">
          <div className="flex min-w-0 items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span className="break-words">{project.completed}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            <span>Team: {project.teamSize}</span>
          </div>
        </div>
      </CardContent>

      {/* Bottom gradient accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] gradient-primary opacity-0 group-hover:opacity-100 transition-opacity" />
    </Card>
  )
}
