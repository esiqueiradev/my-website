import type { IconType } from 'react-icons'
import {
  SiTypescript, SiJavascript, SiPython, SiRuby, SiElixir,
  SiNodedotjs, SiReact, SiNestjs, SiNextdotjs, SiGraphql,
  SiExpress, SiVuedotjs, SiRubyonrails, SiAngular, SiSpringboot,
  SiPostgresql, SiMongodb,
  SiDocker, SiGit, SiClaude, SiGithubcopilot,
} from 'react-icons/si'
import { FaJava, FaAws, FaDatabase } from 'react-icons/fa'

export interface Skill {
  label: string
  icon: IconType
}

export interface Category {
  key: 'languages' | 'frameworks' | 'databases' | 'cloud' | 'ai'
  skills: Skill[]
}

export const categories: Category[] = [
  {
    key: 'languages',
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
    key: 'frameworks',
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
    key: 'databases',
    skills: [
      { label: 'PostgreSQL', icon: SiPostgresql },
      { label: 'MongoDB', icon: SiMongodb },
      { label: 'DynamoDB', icon: FaDatabase },
      { label: 'Neo4J', icon: FaDatabase },
      { label: 'SQL Server', icon: FaDatabase },
    ],
  },
  {
    key: 'cloud',
    skills: [
      { label: 'AWS', icon: FaAws },
      { label: 'Docker', icon: SiDocker },
      { label: 'Git', icon: SiGit },
    ],
  },
  {
    key: 'ai',
    skills: [
      { label: 'Claude Code', icon: SiClaude },
      { label: 'GitHub Copilot', icon: SiGithubcopilot },
    ],
  },
]
