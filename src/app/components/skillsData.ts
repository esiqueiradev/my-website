import type { IconType } from 'react-icons'
import {
  SiTypescript, SiJavascript, SiPython, SiRuby, SiElixir,
  SiNodedotjs, SiReact, SiNestjs, SiNextdotjs, SiGraphql,
  SiExpress, SiVuedotjs, SiRubyonrails, SiAngular, SiSpringboot,
  SiPostgresql, SiMongodb,
  SiDocker, SiGit,
} from 'react-icons/si'
import { FaJava, FaAws, FaDatabase } from 'react-icons/fa'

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
      { label: 'TypeScript', icon: SiTypescript },
      { label: 'JavaScript', icon: SiJavascript },
      { label: 'Python', icon: SiPython },
      { label: 'Ruby', icon: SiRuby },
      { label: 'Java', icon: FaJava },
      { label: 'Elixir', icon: SiElixir },
    ],
  },
  {
    label: 'Frameworks & Libraries',
    skills: [
      { label: 'Node.js', icon: SiNodedotjs },
      { label: 'React', icon: SiReact },
      { label: 'NestJS', icon: SiNestjs },
      { label: 'Next.js', icon: SiNextdotjs },
      { label: 'GraphQL', icon: SiGraphql },
      { label: 'Express', icon: SiExpress },
      { label: 'Vue.js', icon: SiVuedotjs },
      { label: 'Ruby on Rails', icon: SiRubyonrails },
      { label: 'Spring Boot', icon: SiSpringboot },
      { label: 'Angular', icon: SiAngular },
    ],
  },
  {
    label: 'Databases',
    skills: [
      { label: 'PostgreSQL', icon: SiPostgresql },
      { label: 'MongoDB', icon: SiMongodb },
      { label: 'DynamoDB', icon: FaDatabase },
      { label: 'Neo4J', icon: FaDatabase },
      { label: 'SQL Server', icon: FaDatabase },
    ],
  },
  {
    label: 'Cloud & DevOps',
    skills: [
      { label: 'AWS', icon: FaAws },
      { label: 'Docker', icon: SiDocker },
      { label: 'Git', icon: SiGit },
    ],
  },
]

export const competencies: string[] = [
  'Microservices Architecture',
  'Event-Driven Architecture',
  'CI/CD Pipelines',
  'Cloud-Native Development',
  'REST APIs',
  'Code Review',
  'Agile / Scrum',
]
