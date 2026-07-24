import { Service } from '../types';

export const services: Service[] = [
  {
    id: 'employment-verification',
    title: 'Employment Verification',
    description: 'Verify past employment history, roles, responsibilities, and performance through direct contact with previous employers.',
    benefits: ['Reduce bad hires', 'Verify claims', 'Ensure cultural fit'],
    process: ['Collect candidate details', 'Contact HR of previous companies', 'Verify tenure and role', 'Generate comprehensive report'],
    turnaroundTime: '3-5 Business Days',
    requiredDocuments: ['Relieving Letter', 'Experience Certificate', 'Salary Slips'],
    icon: 'Briefcase'
  },
  {
    id: 'education-verification',
    title: 'Education Verification',
    description: 'Authenticate educational credentials directly from universities, colleges, and educational boards globally.',
    benefits: ['Prevent credential fraud', 'Ensure qualified hires', 'Maintain compliance'],
    process: ['Obtain consent and degree copies', 'Contact university registrar', 'Verify authenticity of degree', 'Issue verified status'],
    turnaroundTime: '5-10 Business Days',
    requiredDocuments: ['Degree Certificate', 'Final Marksheets', 'Roll Number/Registration Number'],
    icon: 'GraduationCap'
  },
  {
    id: 'criminal-background',
    title: 'Criminal Background Check',
    description: 'Comprehensive screening of local, state, and national criminal databases to identify potential risks.',
    benefits: ['Ensure workplace safety', 'Mitigate legal risks', 'Protect company assets'],
    process: ['Gather personal details', 'Scan court records', 'Check police databases', 'Compile findings'],
    turnaroundTime: '2-7 Business Days',
    requiredDocuments: ['Govt ID Proof', 'Current Address Proof', 'Consent Form'],
    icon: 'ShieldAlert'
  },
  {
    id: 'identity-verification',
    title: 'Identity Verification',
    description: 'Real-time verification of government-issued IDs to confirm the true identity of individuals.',
    benefits: ['Prevent identity theft', 'Comply with KYC norms', 'Instant results'],
    process: ['Upload ID document', 'AI-powered face match', 'Database cross-verification', 'Instant confirmation'],
    turnaroundTime: 'Real-time / 24 Hours',
    requiredDocuments: ['Aadhaar', 'PAN', 'Passport', 'Voter ID'],
    icon: 'Fingerprint'
  },
  {
    id: 'address-verification',
    title: 'Address Verification',
    description: 'Physical or digital verification of a candidate\'s current and permanent residential addresses.',
    benefits: ['Ensure reachability', 'Prevent fraud', 'Mandatory for high-security roles'],
    process: ['Initiate physical visit or digital ping', 'Capture geo-tagged photos', 'Verify with neighbors', 'Submit location report'],
    turnaroundTime: '3-5 Business Days',
    requiredDocuments: ['Utility Bill', 'Rent Agreement', 'Aadhaar Card'],
    icon: 'MapPin'
  },
  {
    id: 'aadhaar-verification',
    title: 'Aadhaar Verification',
    description: 'Instant validation of Aadhaar details using OTP or biometric authentication against the UIDAI database.',
    benefits: ['Highly reliable', 'Instant KYC', 'Government-backed'],
    process: ['Enter Aadhaar Number', 'Trigger OTP to linked mobile', 'Verify demographic details', 'Generate verified status'],
    turnaroundTime: 'Instant',
    requiredDocuments: ['Aadhaar Number', 'Linked Mobile Number'],
    icon: 'CreditCard'
  },
  {
    id: 'pan-verification',
    title: 'PAN Verification',
    description: 'Authenticate Permanent Account Number details directly with the Income Tax Department database.',
    benefits: ['Tax compliance', 'Financial screening', 'Identity proofing'],
    process: ['Collect PAN Number', 'API fetch from NSDL', 'Match name and DOB', 'Return verification status'],
    turnaroundTime: 'Instant',
    requiredDocuments: ['PAN Card Copy'],
    icon: 'CreditCard'
  },
  {
    id: 'passport-verification',
    title: 'Passport Verification',
    description: 'Verify the authenticity and validity of a candidate\'s passport with issuing authorities.',
    benefits: ['Global hiring', 'Travel readiness', 'Strong identity proof'],
    process: ['Extract MRZ data', 'Verify via official portal', 'Check validity dates', 'Issue clearance'],
    turnaroundTime: '1-3 Business Days',
    requiredDocuments: ['Front and Back Passport Copy'],
    icon: 'Plane'
  },
  {
    id: 'driving-license',
    title: 'Driving License Verification',
    description: 'Check the validity, class, and issuance details of a driving license across national registries.',
    benefits: ['Crucial for logistics', 'Identity validation', 'Safety compliance'],
    process: ['Collect DL number', 'Query transport department DB', 'Verify endorsements', 'Provide status'],
    turnaroundTime: 'Instant - 24 Hours',
    requiredDocuments: ['Driving License Copy'],
    icon: 'Car'
  },
  {
    id: 'police-verification',
    title: 'Police Clearance Certificate (PCC)',
    description: 'Facilitate or verify official Police Clearance Certificates for unblemished criminal records.',
    benefits: ['Highest level of security', 'Mandatory for certain sectors', 'Official certification'],
    process: ['Submit application to local station', 'Police verification process', 'Certificate issuance', 'Final upload'],
    turnaroundTime: '15-30 Business Days',
    requiredDocuments: ['Address Proof', 'ID Proof', 'Photographs'],
    icon: 'BadgeCheck'
  },
  {
    id: 'reference-check',
    title: 'Reference Check',
    description: 'In-depth interviews with professional references to gauge candidate behavior, work ethic, and reliability.',
    benefits: ['Qualitative insights', 'Behavioral assessment', 'Confirm cultural fit'],
    process: ['Contact provided references', 'Conduct structured interview', 'Assess strengths/weaknesses', 'Compile reference report'],
    turnaroundTime: '2-4 Business Days',
    requiredDocuments: ['Contact details of references'],
    icon: 'Users'
  },
  {
    id: 'drug-screening',
    title: 'Drug & Alcohol Screening',
    description: 'Standardized panel drug testing through certified laboratories to ensure a drug-free workplace.',
    benefits: ['Workplace safety', 'Productivity', 'Compliance with regulations'],
    process: ['Schedule lab appointment', 'Sample collection', 'Laboratory analysis', 'Medical Review Officer sign-off'],
    turnaroundTime: '2-5 Business Days',
    requiredDocuments: ['Government ID for lab visit'],
    icon: 'TestTube'
  },
  {
    id: 'credit-check',
    title: 'Credit & Financial Check',
    description: 'Review credit history, defaults, and financial stability, essential for finance and leadership roles.',
    benefits: ['Prevent embezzlement', 'Assess financial responsibility', 'Fulfill regulatory norms'],
    process: ['Obtain candidate consent', 'Fetch credit report from bureaus', 'Analyze defaults/bankruptcies', 'Generate financial health summary'],
    turnaroundTime: '1-3 Business Days',
    requiredDocuments: ['PAN Card', 'Consent Form'],
    icon: 'PieChart'
  },
  {
    id: 'court-record',
    title: 'Court Record Search',
    description: 'Exhaustive search of civil and criminal court records at district, state, and supreme court levels.',
    benefits: ['Identify ongoing litigations', 'Comprehensive risk mitigation', 'Legal compliance'],
    process: ['Identify jurisdictions', 'Search e-courts and physical records', 'Cross-match identifiers', 'Detailed legal summary'],
    turnaroundTime: '5-10 Business Days',
    requiredDocuments: ['Full Name', 'Father\'s Name', 'Address'],
    icon: 'Scale'
  },
  {
    id: 'social-media',
    title: 'Social Media Screening',
    description: 'Analyze public social media profiles for toxic behavior, hate speech, or content violating company values.',
    benefits: ['Protect brand reputation', 'Identify behavioral red flags', 'Holistic candidate view'],
    process: ['Identify profiles', 'AI & manual scan for flagged terms', 'Assess online behavior', 'Generate sanitized report'],
    turnaroundTime: '1-3 Business Days',
    requiredDocuments: ['Social media handles (optional)'],
    icon: 'Share2'
  },
  {
    id: 'vendor-verification',
    title: 'Vendor Verification',
    description: 'Comprehensive due diligence on third-party vendors, suppliers, and business partners.',
    benefits: ['Supply chain security', 'Prevent B2B fraud', 'Compliance'],
    process: ['Collect company details', 'Verify registration and taxes', 'Check market reputation', 'Financial health check'],
    turnaroundTime: '5-15 Business Days',
    requiredDocuments: ['GST Certificate', 'Certificate of Incorporation', 'Bank Details'],
    icon: 'Building2'
  },
  {
    id: 'business-verification',
    title: 'Business Entity Verification',
    description: 'Authenticate the legal existence, status, and directors of a corporate entity.',
    benefits: ['Secure partnerships', 'Legal validation', 'Risk assessment'],
    process: ['Fetch MCA data', 'Verify directorships', 'Check active status', 'Compliance report'],
    turnaroundTime: '1-3 Business Days',
    requiredDocuments: ['CIN', 'Company Name'],
    icon: 'BriefcaseBusiness'
  },
  {
    id: 'executive-due-diligence',
    title: 'Executive Due Diligence',
    description: 'Deep-dive background checks for C-level executives and board members, including media sentiment.',
    benefits: ['Protect corporate governance', 'Avoid high-profile scandals', 'Thorough vetting'],
    process: ['Comprehensive background check', 'Global sanctions search', 'Adverse media scan', 'Directorship checks'],
    turnaroundTime: '10-20 Business Days',
    requiredDocuments: ['Detailed Resume', 'Consent', 'IDs'],
    icon: 'UserSearch'
  },
  {
    id: 'global-background',
    title: 'Global Background Check',
    description: 'International criminal, employment, and education verification across 150+ countries.',
    benefits: ['Hire global talent safely', 'Cross-border compliance', 'Unified reporting'],
    process: ['Engage local partners', 'Comply with local data laws', 'Execute verification', 'Consolidated global report'],
    turnaroundTime: '10-25 Business Days',
    requiredDocuments: ['Passport', 'International Address', 'Consent'],
    icon: 'Globe'
  },
  {
    id: 'tenant-verification',
    title: 'Tenant Verification',
    description: 'Verify identity, criminal background, and creditworthiness of prospective tenants for landlords and property managers.',
    benefits: ['Ensure property safety', 'Prevent rental defaults', 'Peace of mind'],
    process: ['Identity check', 'Eviction history check', 'Credit score analysis', 'Employment confirmation'],
    turnaroundTime: '2-5 Business Days',
    requiredDocuments: ['ID Proof', 'Income Proof', 'Previous Landlord Reference'],
    icon: 'Home'
  }
];
