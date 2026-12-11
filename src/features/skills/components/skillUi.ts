import { getTechIcon } from '@/shared/iconsManager';
import academicIcon from '@/assets/icons/academic.png';
import bootstrapIcon from '@/assets/icons/bootstrap.png';
import businessCardIcon from '@/assets/icons/business-card.jpg';
import codingSkillsIcon from '@/assets/icons/coding_skills.png';
import communicatorIcon from '@/assets/icons/communicator.png';
import csharpIcon from '@/assets/icons/csharp.png';
import cssIcon from '@/assets/icons/css.png';
import defaultCodingIcon from '@/assets/icons/defaultCoding.png';
import dotnetIcon from '@/assets/icons/dotnet.png';
import fastLearnerIcon from '@/assets/icons/fast-learner.png';
import flexibleIcon from '@/assets/icons/flexible-icon.jpg';
import githubIcon from '@/assets/icons/github.png';
import htmlIcon from '@/assets/icons/html5.png';
import javaIcon from '@/assets/icons/java.png';
import javascriptIcon from '@/assets/icons/javascript.png';
import laravelIcon from '@/assets/icons/laravel.png';
import photoshopIcon from '@/assets/icons/photoshop.jpg';
import phpIcon from '@/assets/icons/php.png';
import reactIcon from '@/assets/icons/react.png';
import skillsIcon from '@/assets/icons/skills.png';
import sqlIcon from '@/assets/icons/sql.png';
import teamWorkIcon from '@/assets/icons/team-work.png';
import tutorIcon from '@/assets/icons/tutor.png';

export interface SkillIconOption {
  value: string;
  label: string;
  description: string;
  source: string;
}

const skillIconSources: Record<string, string> = {
  default: defaultCodingIcon,
  skills: skillsIcon,
  teamwork: teamWorkIcon,
  leadership: tutorIcon,
  communication: communicatorIcon,
  fastLearner: fastLearnerIcon,
  flexibility: flexibleIcon,
  mentoring: tutorIcon,
  academic: academicIcon,
  product: businessCardIcon,
  coding: codingSkillsIcon,
  react: reactIcon,
  javascript: javascriptIcon,
  typescript: getTechIcon('typescript'),
  html: htmlIcon,
  css: cssIcon,
  csharp: csharpIcon,
  dotnet: dotnetIcon,
  sql: sqlIcon,
  github: githubIcon,
  bootstrap: bootstrapIcon,
  java: javaIcon,
  php: phpIcon,
  laravel: laravelIcon,
  photoshop: photoshopIcon,
};

export const skillIconOptions: SkillIconOption[] = [
  {
    value: '',
    label: 'Auto',
    description: 'Use the name of the skill',
    source: defaultCodingIcon,
  },
  {
    value: 'skills',
    label: 'Skills',
    description: 'General ability',
    source: skillsIcon,
  },
  {
    value: 'teamwork',
    label: 'Teamwork',
    description: 'Working effectively with others',
    source: teamWorkIcon,
  },
  {
    value: 'leadership',
    label: 'Leadership',
    description: 'Guiding and making decisions',
    source: tutorIcon,
  },
  {
    value: 'communication',
    label: 'Communication',
    description: 'Clarity and listening',
    source: communicatorIcon,
  },
  {
    value: 'fastLearner',
    label: 'Fast Learner',
    description: 'Quick learning ability',
    source: fastLearnerIcon,
  },
  {
    value: 'flexibility',
    label: 'Flexibility',
    description: 'Adaptability to change',
    source: flexibleIcon,
  },
  {
    value: 'mentoring',
    label: 'Mentoring',
    description: 'Technical guidance',
    source: tutorIcon,
  },
  {
    value: 'academic',
    label: 'Academic',
    description: 'Education and methodology',
    source: academicIcon,
  },
  {
    value: 'product',
    label: 'Product',
    description: 'Business vision',
    source: businessCardIcon,
  },
  {
    value: 'coding',
    label: 'Coding',
    description: 'Technical development',
    source: codingSkillsIcon,
  },
  {
    value: 'react',
    label: 'React',
    description: 'Frontend UI',
    source: reactIcon,
  },
  {
    value: 'javascript',
    label: 'JavaScript',
    description: 'Web programming language',
    source: javascriptIcon,
  },
  {
    value: 'typescript',
    label: 'TypeScript',
    description: 'Typed superset of JavaScript',
    source: getTechIcon('typescript'),
  },
  {
    value: 'html',
    label: 'HTML',
    description: 'Web structure',
    source: htmlIcon,
  },
  {
    value: 'css',
    label: 'CSS',
    description: 'Web styles',
    source: cssIcon,
  },
  {
    value: 'csharp',
    label: 'C#',
    description: 'Backend .NET',
    source: csharpIcon,
  },
  {
    value: 'dotnet',
    label: '.NET',
    description: 'APIs and services',
    source: dotnetIcon,
  },
  {
    value: 'sql',
    label: 'SQL',
    description: 'Database management',
    source: sqlIcon,
  },
  {
    value: 'github',
    label: 'GitHub',
    description: 'Version control',
    source: githubIcon,
  },
  {
    value: 'bootstrap',
    label: 'Bootstrap',
    description: 'UI framework',
    source: bootstrapIcon,
  },
  {
    value: 'java',
    label: 'Java',
    description: 'Backend',
    source: javaIcon,
  },
  {
    value: 'php',
    label: 'PHP',
    description: 'Backend web',
    source: phpIcon,
  },
  {
    value: 'laravel',
    label: 'Laravel',
    description: 'Framework PHP',
    source: laravelIcon,
  },
  {
    value: 'photoshop',
    label: 'Photoshop',
    description: 'Diseno visual',
    source: photoshopIcon,
  },
];

export function getSkillIconSource(skillIcon?: string | null, skillName = '') {
  const iconValue = skillIcon?.trim() || skillName.trim() || 'default';

  if (/^https?:\/\//i.test(iconValue) || iconValue.startsWith('/')) {
    return iconValue;
  }

  if (skillIconSources[iconValue]) {
    return skillIconSources[iconValue];
  }

  return getTechIcon(iconValue);
}

export function isSafeCssColor(value?: string | null) {
  if (!value?.trim()) {
    return false;
  }

  return (
    /^#[\da-f]{3,8}$/i.test(value.trim()) ||
    /^rgb(a)?\([\d\s.,%]+\)$/i.test(value.trim()) ||
    /^hsl(a)?\([\d\s.,%]+\)$/i.test(value.trim())
  );
}

export function getSkillAccentColor(value?: string | null) {
  return isSafeCssColor(value) ? value?.trim() : '#06b6d4';
}
