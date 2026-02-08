import { Project, BlogPost, Experience, Skill } from './types';

export const SKILLS: Skill[] = [
  {
    name: 'React & Next.js',
    icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLOP1NLGKOF0lYqmv8xMZXMQ7rmEyG3f9UDLB1JgpDfzb9r8FA1qtCXTnlAAMTIuuXExtdhbA3XVsYN-eTXFRihY1QjBszlMoIqopl6X_g_1GfsQyL3zjz4V-xtO-gxFe7V_fhfHC0h7KFIWT3M5f5-GtSI_NV_BSeN0tLHyBYpywJ6kieMGHNlcgisKuSWSGKihBeo6DL6mA0ZZmvNaqXUN7fWIcScOX7vi-ti8v_7mf9WL2iSEOBI2NW4rH0Zkw5yUmCj20I8JA6',
    description: 'Mastering React 18 concurrent features, server components, and complex state synchronization.',
    tags: ['TS', 'RX', 'NX']
  },
  {
    name: 'Vue.js Ecosystem',
    icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBQPxSGd7l3oOvA_7RDrIuGRnUQSsn97gUOVU5WCANt0wBEn2jtRvsLXg_53NvXAOn9wrusNOtOXrK5eKMuBObDlWOv-zjUNTOZRrZvee6jWQQacVL_jqo67y430vz_Oh41K59k6FcJbOMi0neRown3zDUeGF_YOaFvn0ZWK7i2PLYQB9xI-um6SnrsicaPTR8EkXqGKoIIFN5WodgZhPDVPteS_7GaZ13nLdssdR5EMv5ZsqWS_mbvFOIYHCMw31OfwsQk9Cu5nGn',
    description: 'Advanced Composition API patterns and Nuxt 3 performance optimization workflows.',
    tags: ['PI', 'VT', 'NT']
  },
  {
    name: 'Node.js / Backend',
    icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmkQeYKa3t-Qs_w9_yJj8x3Yap9vcWqaTWNKnVogaldc8ZKt5KFoQa4O7PvwijaSfxg96QEDNNzTG-ctO1z620VEHANyd6McXtBnoBBRgAYqDCZX0OmgAnx92H2hwwocYAuzBtnL_xDbX3y2jAHLI3M3Jp1bkVI5K2S_lNKjXtP2kqNfRZFrfGz9bGtJZdXRpkndeJo-DmPyNfN60e6CwsGb8A_gpiq1CBi9whYOmamFp_zYnVdCg_vSvNKuqCzuYFadgSoXNp5HoZ',
    description: 'Scalable microservices architecture using Express, Fastify, and Prisma ORM.',
    tags: ['EX', 'DB', 'RD']
  },
  {
    name: 'WebGL & Three.js',
    icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpdjNFQgPLcG-O9MhEXjhieybiIakpyhkYGsKRPknb0IC_lwE_trrpobjGt0i0mdLkHeGGOMotSDxqG_5FWRtojCO4UdUCzLAr0eChFqjR8OUIFSKhyKAlTR_M5OpSCOlKSwxgPTQCVsNaMkw2BfC-y2LsANAhZvASCiBS8aBkSNj2kYnUXh9A-6BiNhASAno92A1GANMjl59R6VcbmmiZiNQ_qVV_Mg5duQeeaKs_NC1f8x8TSl1BEPKCZaCs0vULKWJUXlIzX61A',
    description: 'Building immersive 3D environments and custom GLSL shaders for the browser.',
    tags: ['R3', 'SL', 'GS']
  },
    {
    name: 'UI Engineering',
    icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbOYRhpQspfK22RIlAvyWXuw-GM6ivdnl7Dn-G_1J0w_mIto2fVXhjsR0Zze7E2pwGrQS1bhPPFADiOKkAuJOlXlxb7gKJ4UPL6Z1antNSbE2RpO8_RSegvqDez3yCzCqIPkwqKTp04DpPDuz42pO-JpiA_jCAVicFuo5Z59xMd9uweMmY0mVA_FOlPQk7mVWJu5aTICyr2wmZ9tTGKtJy93OAS67jj9u0YTdrno0fe28E38CdM7_Qge6Ypm6th8omzTWzv7kJ14ZS',
    description: 'Expertise in utility-first CSS and component-driven design systems (Tailwind/Radix).',
    tags: ['TW', 'RX', 'SC']
  },
];

export const EXPERIENCE: Experience[] = [
  {
    id: '1',
    role: 'Lead Front-end Developer',
    company: 'Nebula Labs, Tokyo',
    period: '2021 — PRESENT',
    description: [
      'Architecting scalable design systems for SaaS platforms',
      'Mentoring junior engineers and driving code quality standards'
    ],
    color: 'primary'
  },
  {
    id: '2',
    role: 'Creative Engineer',
    company: 'Aura Interactive',
    period: '2018 — 2021',
    description: [
      'Developed interactive marketing campaigns for global brands',
      'Built 3D web configurators using React Three Fiber'
    ],
    color: 'accent'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'ether-dashboard',
    title: 'Ether Dashboard',
    description: 'A futuristic crypto analytics dashboard with real-time 3D charts and biometric-inspired authentication flows.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6cormSm7LOf0TTqkWH0v3TrPWeV80Xietmh2DBBnxE_0w5g0MQCkauxMGVTGUF2jP4B-xGSaJ8nn5jFCdVwuKOT18zCmHkcMafCwZTc2Hj-JraXVV33sEYokxuZWpjUJwOVpNiN2Cl1KkJr893HKftYcGX0PoGx273Y2tOtq6eKpVvK9gMWDDebr-aqECQjddMY7KUXkREoiSUBSqxg9duDccnBFxuIaVkocxAe3yzUDzCzG9JVCPfueQHc0FEVb8XEyRkMIWsBbT',
    tags: ['Web3', 'R3F'],
    stats: [
        { label: 'Latency', value: '< 50ms' },
        { label: 'Users', value: '10k+' }
    ]
  },
  {
    id: 'quantum-ui',
    title: 'Quantum UI',
    description: 'A modular, dark-themed UI library focused on accessibility and ultra-low latency interactions.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgW6OAsaGjeC3kljJcHn6G3weRm9Ac-KHMDDZFqFv8aFXKnc_RxlaE3kGKImEEoOdwKC2092Pd6sXROEeoxi9WR5MVOgIEt4L9CfhPwVh8J-6Oy_-pql4XIpXWJZ-EGaeTUxeyre76hK4sy8UnKBt9heRGq6IismUnkM-2p0kOaPU32YHIDtOvz9LXcO1CKW-dwA0nz5oi9Xnv-RcNDsUtfX8lMfcdlBa_kM8XHjgfMDTRhgufy8xwE2HncoGzxbIk5ieVnjMT940G',
    tags: ['Design Ops', 'React'],
    stats: [
        { label: 'Components', value: '150+' },
        { label: 'Downloads', value: '500k' }
    ]
  },
    {
    id: 'neural-link',
    title: 'Neural-Link Dashboard',
    description: 'Revolutionizing decentralized node monitoring with sub-100ms latency and high-fidelity 3D visualization.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2SrTJr7tNqf7pW8U97WIei6v6cR9z3lItvsOCULNRBWE_RGSR5XqvrLA0MXegLzvJMHsy28ZGmJR4M5jVTYtZxz14MqNAtE-RUZ1NChWaz6qQvu03g0MjcwL__vwrWAjbjpe18YkEdpZOUYWQPYOC6t-eHchcStSeXhRyKIOMoVsjpl78iyNXOLhGCcWXbqr_YhE-U5sXUIyXzc6oWfYYw8w-sLiBB1-s_a5LI6Mnk2E4vL-qcfcGu0w3T9fsyeCfVYBXToA6Akko',
    tags: ['AI', 'Visualization'],
    stats: [
        { label: 'Nodes', value: '5000+' },
        { label: 'Uptime', value: '99.99%' }
    ],
    longDescription: 'A comprehensive management suite for large-scale distributed cloud infrastructure. The challenge was to display real-time telemetry from thousands of concurrent sessions without sacrificing UI responsiveness.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'glassmorphism-architectures',
    title: 'Mastering CSS Grid with Glassmorphism: Building High-Performance Layouts',
    excerpt: 'How to leverage modern CSS properties to create depth and translucency without sacrificing render performance. We dive deep into back-drop filter, composite layers, and grid container strategies...',
    date: 'OCT 12',
    readTime: '8 MIN READ',
    tags: ['CSS Architecture', 'UI Physics'],
    views: 242,
    comments: 18,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAplLSjSJKUWLN_tlkX2v4v5-zhgGkyd7ivVlt_Ml66a9-68xtmubGCmifSDGUkok3tzMRqPQfh0HdWxFeDctLXyvZMQEE4erCVDgrTvFDc7J01nub7bIg7s8qncRsJ9eijW_QXaUQKzG8HYzbqybq2m9lkbiutKI8ZE6UgSgXmPP8m261USVOL8GGffJD4rumsw-bQKXJOz4wJng7uNpLnmUJMfnhGv4Lo6bnasRxuwjBUPz371p-1iAinKyPLAF0A7789XExebNm'
  },
  {
    id: 'advanced-typescript',
    title: 'Advanced TypeScript Design Patterns for Enterprise React Apps',
    excerpt: 'Beyond basics: implementing Higher-Order Types, Utility Types, and the Discriminated Union pattern to create bullet-proof state management in large-scale React applications...',
    date: 'AUG 28',
    readTime: '12 MIN READ',
    tags: ['TypeScript', 'Architecture'],
    views: 510,
    comments: 42
  },
  {
    id: 'framer-motion-deep-dive',
    title: 'Framer Motion Deep Dive: Creating Fluid Layout Transitions',
    excerpt: 'Exploring the layout prop and AnimatePresence to build seamless page transitions that feel native. A look into spring physics and gesture-based interactions...',
    date: 'JUN 15',
    readTime: '6 MIN READ',
    tags: ['Animation'],
    views: 189,
    comments: 7
  }
];
