/**
 * hero-slides.tsx
 * Slides do carrossel do hero da home, por idioma.
 * Para adicionar/editar um slide, altere o array correspondente ao idioma.
 */
import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Calendar, GraduationCap } from 'lucide-react'
import type { AppLocale } from '@/i18n/routing'

export interface HeroSlide {
  id:           string
  badge:        string
  title:        ReactNode
  description:  ReactNode
  imagem:       { src: string; alt: string }
  primaryCta:   { label: string; href: string; Icon: LucideIcon }
  secondaryCta: { label: string; href: string }
}

const WA_AGENDAR: Record<AppLocale, string> = {
  'pt-BR': 'https://wa.me/553197261029?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20NU.V.E.M%20Medicina.',
  en:      'https://wa.me/553197261029?text=Hello!%20I%27d%20like%20to%20book%20an%20appointment%20at%20NU.V.E.M%20Medicina.',
  es:      'https://wa.me/553197261029?text=Hola!%20Me%20gustar%C3%ADa%20agendar%20una%20consulta%20en%20NU.V.E.M%20Medicina.',
}

const HERO_SLIDES_PT: HeroSlide[] = [
  {
    id:    'institucional',
    badge: 'Gastroenterologia e motilidade digestiva em Belo Horizonte',
    title: (
      <>
        Cuidado em{' '}
        <em className="italic text-teal">Saúde Digestiva</em>{' '}
        <span className="italic text-steel/40">e Motilidade</span>
      </>
    ),
    description: (
      <>
        Clínica de gastroenterologia e motilidade digestiva: exames de alta resolução,
        equipe multidisciplinar e formação profissional baseada em casos reais.{' '}
        <strong className="text-teal font-semibold">Gestão certificada pela norma ISO 9001.</strong>
      </>
    ),
    imagem: {
      src: '/images/nuvem-medicina-bh.jpg',
      alt: 'Consultório da NU.V.E.M Medicina em Belo Horizonte',
    },
    primaryCta:   { label: 'Agendar Consulta', href: WA_AGENDAR['pt-BR'], Icon: Calendar },
    secondaryCta: { label: 'Conhecer Especialidades', href: '/especialidades' },
  },
  {
    id:    'curso-dici',
    badge: 'Curso Online · Certificado MEC/FACOP',
    title: (
      <>
        Curso de Aperfeiçoamento em{' '}
        <em className="italic text-teal">DICI</em>: Neurogastroenterologia
      </>
    ),
    description: (
      <>
        96h de formação online com encontros síncronos, certificado MEC/FACOP.
        Diagnóstico e manejo dos Distúrbios da Interação Cérebro-Intestino com a
        Dra. Vera Ângelo e equipe de especialistas.
      </>
    ),
    imagem: {
      src: '/images/dra-vera-angelo.jpg',
      alt: 'Dra. Vera Ângelo, instrutora do curso DICI',
    },
    primaryCta: {
      label: 'Matricular-se agora',
      href:  'https://www.nuvemensino.com.br/checkout/dici-neurogastroenterologia-2026',
      Icon:  GraduationCap,
    },
    secondaryCta: {
      label: 'Ver detalhes do curso',
      href:  'https://www.nuvemensino.com.br/cursos/dici-neurogastroenterologia-2026',
    },
  },
  {
    // Curso gravado (aula ao vivo de 12/12/2026), vendido na NU.V.E.M Ensino.
    // Para voltar ao slide do exame, ver o histórico do git
    // (id 'exame-teste-respiratorio'), sem o título antigo "Diagnóstico Preciso".
    id:    'curso-testes-respiratorios',
    badge: 'Curso online · aula gravada',
    title: (
      <>
        Curso de Testes Respiratórios de{' '}
        <em className="italic text-teal">H₂, CH₄ e H₂S</em>
      </>
    ),
    description: (
      <>
        Aula teórico-prática com a Dra. Vera Ângelo, em parceria com a Health Go,
        gravada na NU.V.E.M Medicina: preparo, coleta, leitura no equipamento e
        interpretação do resultado. São 5 horas de aula para assistir quando quiser,
        com acesso por 1 ano, apostila em PDF e certificado de conclusão.
      </>
    ),
    imagem: {
      src: '/images/teste-respiratorio-1.webp',
      alt: 'Teste respiratório com equipamento HealthGo AIR na NU.V.E.M Medicina',
    },
    primaryCta: {
      label: 'Matricular-se agora',
      href:  'https://www.nuvemensino.com.br/checkout/testes-respiratorios-h2-ch4-h2s-teorico-pratico',
      Icon:  GraduationCap,
    },
    secondaryCta: {
      label: 'Ver detalhes do curso',
      href:  'https://www.nuvemensino.com.br/cursos/testes-respiratorios-h2-ch4-h2s-teorico-pratico',
    },
  },
]

const HERO_SLIDES_EN: HeroSlide[] = [
  {
    id:    'institucional',
    badge: 'Gastroenterology and digestive motility in Belo Horizonte',
    title: (
      <>
        Care in{' '}
        <em className="italic text-teal">Digestive Health</em>{' '}
        <span className="italic text-steel/40">and Motility</span>
      </>
    ),
    description: (
      <>
        A gastroenterology and digestive motility clinic: high-resolution exams,
        a multidisciplinary team, and case-based medical education.{' '}
        <strong className="text-teal font-semibold">Management certified under ISO 9001.</strong>
      </>
    ),
    imagem: {
      src: '/images/nuvem-medicina-bh.jpg',
      alt: 'NU.V.E.M Medicina office in Belo Horizonte',
    },
    primaryCta:   { label: 'Book an Appointment', href: WA_AGENDAR.en, Icon: Calendar },
    secondaryCta: { label: 'Explore Specialties', href: '/especialidades' },
  },
  {
    id:    'curso-dici',
    badge: 'Online Course · MEC/FACOP Certified',
    title: (
      <>
        Advanced Course in{' '}
        <em className="italic text-teal">DICI</em>: Neurogastroenterology
      </>
    ),
    description: (
      <>
        96 hours of online training with live sessions, MEC/FACOP certified.
        Diagnosis and management of Disorders of Gut-Brain Interaction with Dr.
        Vera Ângelo and her team of specialists.
      </>
    ),
    imagem: {
      src: '/images/dra-vera-angelo.jpg',
      alt: 'Dr. Vera Ângelo, instructor of the DICI course',
    },
    primaryCta: {
      label: 'Enroll now',
      href:  'https://www.nuvemensino.com.br/checkout/dici-neurogastroenterologia-2026',
      Icon:  GraduationCap,
    },
    secondaryCta: {
      label: 'See course details',
      href:  'https://www.nuvemensino.com.br/cursos/dici-neurogastroenterologia-2026',
    },
  },
  {
    id:    'curso-testes-respiratorios',
    badge: 'Online course · recorded class',
    title: (
      <>
        Breath Testing Course:{' '}
        <em className="italic text-teal">H₂, CH₄ and H₂S</em>
      </>
    ),
    description: (
      <>
        A theory-and-practice class with Dr. Vera Ângelo, in partnership with Health
        Go, recorded at NU.V.E.M Medicina: patient preparation, sampling, device
        reading and result interpretation. Five hours of class in Portuguese to watch
        at your own pace, with 1-year access, course materials in English and a
        certificate of completion.
      </>
    ),
    imagem: {
      src: '/images/teste-respiratorio-1.webp',
      alt: 'Breath test with HealthGo AIR equipment at NU.V.E.M Medicina',
    },
    primaryCta: {
      label: 'Enroll now',
      href:  'https://www.nuvemensino.com.br/checkout/testes-respiratorios-h2-ch4-h2s-teorico-pratico',
      Icon:  GraduationCap,
    },
    secondaryCta: {
      label: 'Course details',
      href:  'https://www.nuvemensino.com.br/cursos/testes-respiratorios-h2-ch4-h2s-teorico-pratico',
    },
  },
]

const HERO_SLIDES_ES: HeroSlide[] = [
  {
    id:    'institucional',
    badge: 'Gastroenterología y motilidad digestiva en Belo Horizonte',
    title: (
      <>
        Cuidado en{' '}
        <em className="italic text-teal">Salud Digestiva</em>{' '}
        <span className="italic text-steel/40">y Motilidad</span>
      </>
    ),
    description: (
      <>
        Clínica de gastroenterología y motilidad digestiva: exámenes de alta
        resolución, equipo multidisciplinario y formación profesional basada en
        casos reales.{' '}
        <strong className="text-teal font-semibold">Gestión certificada según la norma ISO 9001.</strong>
      </>
    ),
    imagem: {
      src: '/images/nuvem-medicina-bh.jpg',
      alt: 'Consultorio de NU.V.E.M Medicina en Belo Horizonte',
    },
    primaryCta:   { label: 'Agendar Consulta', href: WA_AGENDAR.es, Icon: Calendar },
    secondaryCta: { label: 'Conocer Especialidades', href: '/especialidades' },
  },
  {
    id:    'curso-dici',
    badge: 'Curso Online · Certificado MEC/FACOP',
    title: (
      <>
        Curso de Perfeccionamiento en{' '}
        <em className="italic text-teal">DICI</em>: Neurogastroenterología
      </>
    ),
    description: (
      <>
        96h de formación online con encuentros sincrónicos, certificado MEC/FACOP.
        Diagnóstico y manejo de los Trastornos de la Interacción Cerebro-Intestino
        con la Dra. Vera Ângelo y su equipo de especialistas.
      </>
    ),
    imagem: {
      src: '/images/dra-vera-angelo.jpg',
      alt: 'Dra. Vera Ângelo, instructora del curso DICI',
    },
    primaryCta: {
      label: 'Inscribirme ahora',
      href:  'https://www.nuvemensino.com.br/checkout/dici-neurogastroenterologia-2026',
      Icon:  GraduationCap,
    },
    secondaryCta: {
      label: 'Ver detalles del curso',
      href:  'https://www.nuvemensino.com.br/cursos/dici-neurogastroenterologia-2026',
    },
  },
  {
    id:    'curso-testes-respiratorios',
    badge: 'Curso online · clase grabada',
    title: (
      <>
        Curso de Pruebas Respiratorias de{' '}
        <em className="italic text-teal">H₂, CH₄ y H₂S</em>
      </>
    ),
    description: (
      <>
        Clase teórico-práctica con la Dra. Vera Ângelo, en alianza con Health Go,
        grabada en NU.V.E.M Medicina: preparación, recolección, lectura en el equipo e
        interpretación del resultado. Cinco horas de clase en portugués para ver a su
        ritmo, con acceso por 1 año, material en español y certificado de
        finalización.
      </>
    ),
    imagem: {
      src: '/images/teste-respiratorio-1.webp',
      alt: 'Prueba respiratoria con equipo HealthGo AIR en NU.V.E.M Medicina',
    },
    primaryCta: {
      label: 'Inscribirse ahora',
      href:  'https://www.nuvemensino.com.br/checkout/testes-respiratorios-h2-ch4-h2s-teorico-pratico',
      Icon:  GraduationCap,
    },
    secondaryCta: {
      label: 'Ver detalles del curso',
      href:  'https://www.nuvemensino.com.br/cursos/testes-respiratorios-h2-ch4-h2s-teorico-pratico',
    },
  },
]

export function getHeroSlides(locale: AppLocale): HeroSlide[] {
  if (locale === 'en') return HERO_SLIDES_EN
  if (locale === 'es') return HERO_SLIDES_ES
  return HERO_SLIDES_PT
}
