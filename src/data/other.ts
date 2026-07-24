import { BlogPost } from '../types';

export const blogs: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'The Hidden Costs of Skipping Background Checks',
    excerpt: 'Discover why bypassing employee verification can lead to costly legal battles, reputational damage, and toxic workplace culture.',
    category: 'HR Strategy',
    date: 'Oct 12, 2026',
    author: 'Elena Rostova',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: 'blog-2',
    title: 'Understanding the DPDP Act for Indian Employers',
    excerpt: 'A comprehensive guide on how India\'s Digital Personal Data Protection Act affects candidate data collection and background screening.',
    category: 'Compliance',
    date: 'Oct 05, 2026',
    author: 'Rajiv Menon',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: 'blog-3',
    title: 'The Rise of Credential Fraud in Remote Work',
    excerpt: 'As remote work becomes the norm, fake degrees and inflated experience are on the rise. Learn how to protect your organization.',
    category: 'Trends',
    date: 'Sep 28, 2026',
    author: 'Sarah Jenkins',
    image: 'https://images.unsplash.com/photo-1593642532744-d377ab507dc8?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: 'blog-4',
    title: 'How AI is Transforming Background Verification',
    excerpt: 'Explore how artificial intelligence and machine learning are making background checks faster, more accurate, and unbiased.',
    category: 'Technology',
    date: 'Sep 15, 2026',
    author: 'Dr. Alan Turing',
    image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: 'blog-5',
    title: 'Building a Culture of Trust with Transparent Screening',
    excerpt: 'Background checks don\'t have to be adversarial. Learn how to communicate your screening process to build trust with candidates.',
    category: 'Company Culture',
    date: 'Sep 02, 2026',
    author: 'Maya Patel',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: 'blog-6',
    title: 'A Guide to Global Background Checks',
    excerpt: 'Hiring across borders? Understand the complexities of international data privacy laws and cross-border verification processes.',
    category: 'Global Hiring',
    date: 'Aug 20, 2026',
    author: 'James Wilson',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=600&h=400'
  }
];

export const processSteps = [
  { step: 1, title: 'Request Received', description: 'HR initiates a request via dashboard or ATS integration.', icon: 'ClipboardList' },
  { step: 2, title: 'Document Collection', description: 'Candidate uploads required documents via a secure mobile link.', icon: 'FileText' },
  { step: 3, title: 'Identity Validation', description: 'AI-driven instant check against government databases.', icon: 'UserCheck' },
  { step: 4, title: 'Background Investigation', description: 'Our experts verify employment, education, and criminal records.', icon: 'Search' },
  { step: 5, title: 'Quality Review', description: 'Multi-tiered quality assurance to ensure 99.9% accuracy.', icon: 'ShieldCheck' },
  { step: 6, title: 'Final Verification Report', description: 'Comprehensive report delivered securely to your dashboard.', icon: 'CheckCircle' }
];

export const reasonsToChooseUs = [
  { title: 'Fast Turnaround', description: 'Industry-leading SLA with real-time updates and instant ID checks.', icon: 'Zap' },
  { title: '99.9% Accuracy', description: 'Rigorous multi-stage quality control process for error-free reporting.', icon: 'Target' },
  { title: 'PAN India Coverage', description: 'Extensive physical network covering every district across India.', icon: 'Map' },
  { title: 'International Verification', description: 'Global reach spanning 150+ countries with local compliance.', icon: 'Globe2' },
  { title: 'GDPR & DPDP Compliance', description: 'Strict adherence to global and local data privacy regulations.', icon: 'Lock' },
  { title: 'ISO Certified Processes', description: 'ISO 27001 certified information security management systems.', icon: 'Award' },
  { title: 'Secure Data Handling', description: 'Bank-grade encryption for data at rest and in transit.', icon: 'Database' },
  { title: 'Experienced Team', description: 'Verification specialists with decades of combined industry expertise.', icon: 'Users' },
  { title: 'Dedicated Support', description: '24/7 account management and priority support for enterprise clients.', icon: 'Headphones' },
  { title: 'Custom Packages', description: 'Tailor-made verification matrices to fit your exact risk profile.', icon: 'Settings' }
];

export const pricingPlans = [
  {
    name: 'Basic',
    description: 'Perfect for small businesses making occasional hires.',
    features: ['Identity Verification', 'Criminal Court Record Check', '1 Employment Verification', 'Standard Support', '5-7 Days Turnaround'],
    recommended: false
  },
  {
    name: 'Standard',
    description: 'Ideal for growing companies with regular hiring needs.',
    features: ['Everything in Basic', 'Education Verification', 'Address Verification (Digital)', 'Reference Check', 'Priority Support', '3-5 Days Turnaround'],
    recommended: true
  },
  {
    name: 'Business',
    description: 'Comprehensive vetting for established organizations.',
    features: ['Everything in Standard', 'Global Sanctions Check', 'Drug & Alcohol Screening', 'Social Media Screening', 'API Access', 'Dedicated Account Manager'],
    recommended: false
  },
  {
    name: 'Enterprise',
    description: 'Custom solutions for high-volume, global hiring.',
    features: ['Custom Verification Matrix', 'Global Background Checks', 'Executive Due Diligence', 'ATS Integrations (Workday, etc.)', 'Volume Discounts', '24/7 Premium Support'],
    recommended: false
  }
];

export const complianceBadges = [
  { name: 'GDPR Compliant', icon: 'Shield' },
  { name: 'DPDP Act (India)', icon: 'FileKey' },
  { name: 'ISO 27001', icon: 'Award' },
  { name: 'SOC 2 Ready', icon: 'Lock' },
  { name: 'Data Encryption', icon: 'Key' },
  { name: 'Secure Storage', icon: 'Database' },
];
