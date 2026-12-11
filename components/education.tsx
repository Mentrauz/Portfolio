"use client"

import type React from "react"
import { BookOpen, GraduationCap, Trophy, CheckCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SectionContainer, SectionHeader } from "@/components/ui/section-container"
import { Separator } from "@/components/ui/separator"

export default function Education() {
  return (
    <SectionContainer id="education">
      <SectionHeader title="Education" />

      <Card className="overflow-hidden">
        <CardHeader className="pb-4 px-4 sm:px-6">
          <div className="flex items-start gap-2">
            <GraduationCap className="size-4 stroke-[1.5] text-muted-foreground shrink-0 mt-0.5" />
            <CardTitle className="text-lg sm:text-xl">B.Tech in Computer Science and Engineering</CardTitle>
          </div>
          <div className="mt-3 flex flex-col gap-1 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
            <span>Marwadi University</span>
            <span className="hidden sm:inline">•</span>
            <span>Rajkot, Gujarat</span>
            <div className="flex items-center gap-3 sm:ml-auto">
              <span>2022 - Feb 2026</span>
              <span className="hidden sm:inline">•</span>
              <span>GPA: 7</span>
            </div>
          </div>
        </CardHeader>
        <Separator className="opacity-50" />
        <CardContent className="bg-card/50 px-4 pt-6 pb-8 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-12 mt-2">
            <div>
              <h3 className="text-lg font-semibold mb-4">Key Coursework</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                <CourseItem name="Machine Learning" grade="A" />
                <CourseItem name="Data Structures and Algorithms" grade="A" />
                <CourseItem name="Web Development" grade="A" />
                <CourseItem name="Networking" grade="A" />
                <CourseItem name="Cloud Computing" grade="A" />
                <CourseItem name="Data Warehousing" grade="A" />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Key Achievements</h3>
              <div className="space-y-6">
                <AchievementItem
                  icon={<Trophy className="size-4 stroke-[1.5] text-muted-foreground" />}
                  title="Research Excellence"
                  description="Built a generative AI system for personalized content creation as a team research project."
                />
                <AchievementItem
                  icon={<CheckCircle className="size-4 stroke-[1.5] text-muted-foreground" />}
                  title="Technical Innovation"
                  description="Developed a system for generating high-quality code with a personalized UI, following SOLID and DRY principles."
                />
                <AchievementItem
                  icon={<BookOpen className="size-4 stroke-[1.5] text-muted-foreground" />}
                  title="Academic Leadership"
                  description="Workshop Host: Intro to Deep Learning, conducted a hands-on session attended by 80+ students, covering neural networks, backpropagation, and PyTorch basics."
                />
              </div>
            </div>
          </div>

          <Separator className="my-8 opacity-50" />
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Skills Developed</h3>
            <ul className="grid gap-3 text-sm text-secondary-text sm:grid-cols-2">
              <li>ML Research</li>
              <li>Data Analysis</li>
              <li>Web Development</li>
              <li>Cloud Computing</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </SectionContainer>
  )
}

interface CourseItemProps {
  name: string
  grade: string
}

function CourseItem({ name, grade }: CourseItemProps) {
  return (
    <div className="flex justify-between items-center gap-3">
      <div className="min-w-0">{name}</div>
      <div className="bg-muted border border-border text-foreground size-6 rounded-md flex items-center justify-center font-mono text-xs">
        {grade}
      </div>
    </div>
  )
}

interface AchievementItemProps {
  icon: React.ReactNode
  title: string
  description: string
}

function AchievementItem({ icon, title, description }: AchievementItemProps) {
  return (
    <div className="bg-muted border border-border rounded-lg p-4">
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <h4 className="font-medium">{title}</h4>
      </div>
      <p className="text-sm text-secondary-text">{description}</p>
    </div>
  )
}

