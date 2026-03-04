
import { Project, Testimonial, SiteContent } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Nexus Core 리브랜딩',
    category: '브랜드 필름',
    role: '아트 디렉션, 3D 모션',
    description: '글로벌 테크 기업을 위한 데이터 유동성의 시각적 탐구. 추상적인 개념을 실질적인 3D 구조물로 변환했습니다.',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200',
    client: 'Nexus Global',
    year: '2024'
  },
  {
    id: '2',
    title: 'Aura 헤드폰 광고',
    category: '제품 광고',
    role: '라이팅, 렌더링',
    description: '포토리얼리스틱한 매크로 샷과 역동적인 물리 시뮬레이션을 통해 프리미엄 소재와 음향 공학을 강조했습니다.',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1200',
    client: 'Aura Audio',
    year: '2023'
  },
  {
    id: '3',
    title: 'CryptoFlow UI 모션',
    category: '디지털 프로덕트',
    role: 'UI 애니메이션',
    description: '혁신적인 DeFi 플랫폼을 위해 평면적인 UI와 몰입형 3D 경험 사이의 간극을 메웠습니다.',
    imageUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1200',
    client: 'CryptoFlow',
    year: '2024'
  }
];

export const INITIAL_CONTENT: SiteContent = {
  siteName: 'FRAME414',
  hero: {
    badge: '신규 프로젝트 의뢰 가능 • 2024년 상반기',
    title: '상상을 넘어 움직이는 브랜딩.',
    subtitle: '브랜드의 메시지를 몰입감 있는 3D 모션 그래픽으로 번역합니다. 제품 커머셜, 브랜드 필름, 하이엔드 비주얼 전문 스튜디오 Frame414입니다.',
    visible: true
  },
  work: {
    title: 'Selected Works',
    subtitle: 'Frame414가 제안하는 가장 임팩트 있는 비주얼 솔루션입니다.',
    visible: true
  },
  service: {
    title: '브랜드의 가치를 압도적인 시각 경험으로.',
    description: 'Frame414는 단순한 애니메이션을 넘어, 브랜드가 전달하고자 하는 본질적인 가치를 3D 모션 그래픽으로 시각화합니다. 우리의 서비스는 기획 단계부터 최종 렌더링까지 전 과정을 긴밀한 소통을 통해 완성합니다.',
    capabilities: [
      '3D 모델링 & 애니메이션',
      '제품 시각화 & 커머셜',
      '고난도 다이내믹 시뮬레이션',
      '브랜드 시네마틱 필름'
    ],
    projectsCount: '40+',
    partnersCount: '12',
    visible: true
  },
  process: {
    title: '예측 가능한 결과, 매끄러운 진행.',
    steps: [
      { title: '01 상담 및 기획', desc: '브랜드의 목표와 정체성, 전달하고자 하는 핵심 메시지를 심도 있게 파악합니다.' },
      { title: '02 컨셉 개발', desc: '비전에 부합하는 무드보드, 스타일 프레임 및 시각적 언어를 개발합니다.' },
      { title: '03 3D 제작', desc: '모델링, 텍스처링, 라이팅 및 애니메이션 작업을 반복적인 피드백과 함께 진행합니다.' },
      { title: '04 최종 납품', desc: '컬러 그레이딩, 컴포지팅 및 고해상도 최종 렌더링을 통해 완성도를 높입니다.' }
    ],
    visible: true
  },
  contact: {
    title: '함께 상징적인 결과물을 만듭니다.',
    description: '함께하고 싶은 프로젝트가 있으신가요? 현재 2024년 상반기 신규 의뢰를 접수 중입니다.',
    email: 'hello@frame414.com',
    responseTime: '24시간 이내',
    visible: true
  },
  testimonials: {
    visible: true
  }
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    content: "디테일 수준과 기술적 실행력이 기대 이상이었습니다. 런칭 후 브랜드 참여도가 40% 상승했습니다.",
    author: "김지수",
    company: "Nexus Global 마케팅 팀장"
  },
  {
    id: '2',
    content: "함께 일해본 3D 아티스트 중 가장 전문적이었습니다. 커뮤니케이션이 원활했고 결과물은 세계적인 수준이었습니다.",
    author: "박상준",
    company: "Aura Creative Director"
  }
];
