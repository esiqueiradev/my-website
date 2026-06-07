import type { IconType } from 'react-icons'
import {
  SiC, SiJavascript, SiTypescript, SiPython, SiMysql, SiHtml5,
  SiReact, SiNextdotjs, SiNodedotjs, SiExpress, SiSpringboot, SiExpo,
  SiGithub, SiMongodb, SiN8N, SiPostman, SiGooglecloud, SiFirebase, SiFfmpeg,
} from 'react-icons/si'
import { FaJava, FaAws, FaCss3Alt } from 'react-icons/fa'

export interface Skill {
  label: string
  icon: IconType
}

export interface Category {
  label: string
  skills: Skill[]
}

export const categories: Category[] = [
  {
    label: 'Languages',
    skills: [
      { label: 'C / C++', icon: SiC },
      { label: 'Java', icon: FaJava },
      { label: 'JavaScript', icon: SiJavascript },
      { label: 'TypeScript', icon: SiTypescript },
      { label: 'Python', icon: SiPython },
      { label: 'SQL', icon: SiMysql },
      { label: 'HTML5', icon: SiHtml5 },
      { label: 'CSS3', icon: FaCss3Alt },
    ],
  },
  {
    label: 'Frameworks & Libraries',
    skills: [
      { label: 'React', icon: SiReact },
      { label: 'Next.js', icon: SiNextdotjs },
      { label: 'Node.js', icon: SiNodedotjs },
      { label: 'Express', icon: SiExpress },
      { label: 'Spring Boot', icon: SiSpringboot },
      { label: 'React Native', icon: SiExpo },
    ],
  },
  {
    label: 'Tools & Platforms',
    skills: [
      { label: 'Git & GitHub', icon: SiGithub },
      { label: 'AWS', icon: FaAws },
      { label: 'MongoDB', icon: SiMongodb },
      { label: 'n8n', icon: SiN8N },
      { label: 'Postman', icon: SiPostman },
      { label: 'Google Cloud', icon: SiGooglecloud },
      { label: 'Firebase', icon: SiFirebase },
      { label: 'FFmpeg', icon: SiFfmpeg },
    ],
  },
]

export const competencies: string[] = [
  'Presentations',
  'Oratory',
  'Team Leadership',
  'Event Hosting',
  'Agile Methodologies',
  'Problem Solving',
]
