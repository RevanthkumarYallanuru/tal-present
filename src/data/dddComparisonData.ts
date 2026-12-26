export type Priority = 'P0' | 'P1' | 'P2';
export type StepStatus = 'COVERED' | 'PARTIAL' | 'MISSING';

export interface PhaseSummary {
  id: number;
  name: string;
  steps: string;
  gate: string;
  score: number;
  alignment: string;
  strengths: string[];
  gaps: string[];
}

export interface GapItem {
  id: string;
  priority: Priority;
  title: string;
  steps: string;
  gateImpact: string;
  currentState: string;
  impact: string;
  approach: string;
  outcomes: string[];
  remediationPhase: string;
}

export interface PlaybookStep {
  num: string;
  phase: number;
  phaseName: string;
  name: string;
  status: StepStatus;
  evidence: string;
  gap: string;
  approach: string;
}

export interface RemediationPhase {
  code: string;
  title: string;
  gatesClosed: string;
  focus: string;
  outcomes: string[];
  exitCriteria: string;
}

export interface AcronymItem {
  short: string;
  full: string;
  category: 'Lifecycle' | 'Data & Security' | 'Architecture & QA';
}

export const ACRONYMS: AcronymItem[] = [
  { short: 'DDD', full: 'Data-Driven Development (designing data & tests before coding)', category: 'Lifecycle' },
  { short: 'PRD', full: 'Product Requirements Document (single agreed product plan)', category: 'Lifecycle' },
  { short: 'NFR', full: 'Non-Functional Requirement (speed, security, uptime & privacy targets)', category: 'Lifecycle' },
  { short: 'KPI', full: 'Key Performance Indicator (measurable goal for business success)', category: 'Lifecycle' },
  { short: 'UAT', full: 'User Acceptance Testing (real-world sign-off checks by end users)', category: 'Lifecycle' },
  { short: 'IDs (REQ / US / BR / TC)', full: 'Requirement / User Story / Business Rule / Test Case tracking IDs', category: 'Lifecycle' },
  { short: 'OLTP', full: 'Live Operational Database (handles day-to-day user actions)', category: 'Data & Security' },
  { short: 'OLAP', full: 'Analytics & Reporting Warehouse (powers dashboards and trends)', category: 'Data & Security' },
  { short: 'RLS', full: 'Row-Level Security (keeps each company’s and user’s data strictly private)', category: 'Data & Security' },
  { short: 'RBAC', full: 'Role-Based Access Control (controls what each role is allowed to do)', category: 'Data & Security' },
  { short: 'PII', full: 'Personally Identifiable Information (emails, phones, resumes, IDs)', category: 'Data & Security' },
  { short: 'DPDP', full: 'Digital Personal Data Protection Act (India’s 2023 data privacy law)', category: 'Data & Security' },
  { short: 'ADR', full: 'Architecture Decision Record (written note explaining why a choice was made)', category: 'Architecture & QA' },
  { short: 'HLD / LLD', full: 'High-Level Design / Low-Level Design (system blueprint & detailed specs)', category: 'Architecture & QA' },
  { short: 'CI/CD', full: 'Continuous Integration / Delivery (automatic testing & safe deployment)', category: 'Architecture & QA' },
  { short: 'RTO / RPO', full: 'Recovery Time / Recovery Point Objective (how fast we recover & zero data loss)', category: 'Architecture & QA' },
  { short: 'QPS', full: 'Queries Per Second (how many database requests succeed every second)', category: 'Architecture & QA' },
  { short: 'OWASP', full: 'Global standard checklist for web application security', category: 'Architecture & QA' },
  { short: 'WCAG', full: 'Web Accessibility Guidelines (making apps usable for everyone)', category: 'Architecture & QA' },
];

export const OVERALL_METRICS = {
  overallScore: 63,
  totalPhases: 8,
  totalSteps: 46,
  totalGates: 8,
  coveredSteps: 6,
  partialSteps: 32,
  missingSteps: 8,
  dbTables: 281,
  totalRows: '22.05M',
  dbTestsPassed: '130 / 130',
  apiTestsPassed: '33 / 33',
  rlsCoverage: '281 / 281',
  rtoMeasured: '252.45s',
  peakQps: '442.5 QPS',
};

export const PHASE_SUMMARIES: PhaseSummary[] = [
  {
    id: 1,
    name: 'Discover',
    steps: '01–05',
    gate: 'G1',
    score: 54,
    alignment: 'Partial',
    strengths: [
      'Clear 11-module platform structure and 4-person team ownership',
      '6 primary app roles (backed by 10 fine-grained database access roles) are clearly mapped',
      'Initial research done across 8 portals (LinkedIn, Naukri, Unstop, Monster; Chegg, Internshala, Upwork, Fiverr) to shape workflows & access',
    ],
    gaps: [
      'Single numbered list of all product requirements and user personas',
      'Formal written summary capturing the 8-portal competitor research notes',
      'Clear numeric targets for speed, accessibility, and privacy compliance',
      'Documented fallback paths for cancellations, refunds, and errors',
    ],
  },
  {
    id: 2,
    name: 'Model',
    steps: '06–12',
    gate: 'G2',
    score: 84,
    alignment: 'Strong',
    strengths: [
      '281 well-structured tables covering every part of the business',
      'Over 4,300 built-in database rules preventing bad or broken data',
      'Complete data dictionary where every field has a clear description',
    ],
    gaps: [
      'Simple visual status diagrams (state machines) showing which status changes are allowed or blocked',
      'One unified rule list combining database rules and app rules',
      'Table-by-table privacy register specifying how long personal data is kept and how it is erased',
    ],
  },
  {
    id: 3,
    name: 'Prove',
    steps: '13–21',
    gate: 'G3',
    score: 86,
    alignment: 'Strong',
    strengths: [
      '130 database checks passed — including privacy isolation and simultaneous-user stress checks',
      'Loaded with 22.05 million realistic records across candidates, jobs, and applications',
      'Verified that a brand-new database can be restored cleanly from backup',
    ],
    gaps: [
      'A small fixed “reference dataset” with known answers for quick automated checks',
      'An automatic check ensuring the data dictionary always matches the live database',
      'One central Decision Log recording all design choices in one place',
    ],
  },
  {
    id: 4,
    name: 'Platform',
    steps: '22–28',
    gate: 'G4',
    score: 68,
    alignment: 'Good Progress',
    strengths: [
      'Full backup-and-restore recovery drill completed in 4 minutes 12 seconds with zero data loss',
      'Tested 50 simultaneous users hitting 442 requests per second with zero system locks',
      'Data realism reconciled across companies, consultancies, salaries, and trends',
    ],
    gaps: [
      'Written contracts for external services (email, payments, file storage)',
      'Safe bulk-import process that separates and logs any invalid rows',
      'One-click automated tests that run automatically whenever teammates push code',
    ],
  },
  {
    id: 5,
    name: 'Insight',
    steps: '29–30',
    gate: 'G5',
    score: 82,
    alignment: 'Strong',
    strengths: [
      'Dedicated reporting warehouse that matches live operational counts 1-to-1',
      'Live interactive dashboards for Super Admins, Organisations, Recruiters, and Candidates',
      'Visual Studio dashboard with 16/16 passing quality scorecards',
    ],
    gaps: [
      'Numbered KPI catalogue linking everyday operational metrics to business goals',
      'Automatic alerts when hiring or conversion trends suddenly drop',
      'Short executive summary explaining what the charts mean for leadership',
    ],
  },
  {
    id: 6,
    name: 'Specify',
    steps: '31–35',
    gate: 'G6',
    score: 28,
    alignment: 'Needs Work',
    strengths: [
      'Clear mapping between core app features and database tables',
      '10 live verified demo accounts covering every user role in the platform',
    ],
    gaps: [
      'One single Product Requirements Document clearly stating what is in and out of scope',
      'Simple plain-English user stories with clear “pass/fail” acceptance checks',
      'Audit explaining which of the 281 tables are live today vs. planned for later phases',
      'End-to-end Traceability Matrix linking every requirement to its tests and metrics',
    ],
  },
  {
    id: 7,
    name: 'Design',
    steps: '36–41',
    gate: 'G7',
    score: 52,
    alignment: 'Partial',
    strengths: [
      'Clean separation between frontend, backend API, and PostgreSQL database',
      '33 live API security and recruitment workflow tests passing',
    ],
    gaps: [
      'Written Architecture Decision Records explaining why key tech choices were made',
      'Documented backup plans when external services slow down or fail',
      'Standard interactive API specification (OpenAPI 3.1) so frontend and backend stay 100% aligned',
    ],
  },
  {
    id: 8,
    name: 'Release',
    steps: '42–46',
    gate: 'G8',
    score: 46,
    alignment: 'Partial',
    strengths: [
      'Both backend and frontend build cleanly with zero errors',
      'Ready-to-share database export package and safe Git setup for team collaboration',
    ],
    gaps: [
      'Automatic GitHub quality checks (builds, tests, security & secret scans on every change)',
      'Structured review log for AI-assisted code and rehearsed rollback checklist',
      'Live health monitoring for speed and errors once deployed',
    ],
  },
];

export const GAP_ITEMS: GapItem[] = [
  {
    id: 'GAP-01',
    priority: 'P0',
    title: 'Connect Requirements, Rules, Tests & Metrics (Traceability)',
    steps: 'Steps 01, 31, 34',
    gateImpact: 'Required for Gates G1 & G6',
    currentState: 'Requirements, features, database rules, and tests all exist, but they are not linked together with shared IDs.',
    impact: 'When something changes, it is hard to quickly see which features, tables, tests, or business metrics are affected.',
    approach: 'Give every requirement, story, rule, test, and metric a simple ID and automatically generate a master tracking table.',
    outcomes: ['Unified Requirements List', 'Plain-English User Stories', 'Auto-Generated Traceability Table'],
    remediationPhase: 'Phase A & C',
  },
  {
    id: 'GAP-02',
    priority: 'P0',
    title: 'Column-Level Data Privacy & DPDP Compliance Register',
    steps: 'Steps 04, 12',
    gateImpact: 'Required for Gate G2',
    currentState: 'Strong security is already built in (private data isolation, encrypted passwords, masked views), but there is no written privacy register.',
    impact: 'Under privacy laws like India’s DPDP Act 2023, we must clearly document which fields hold personal data, how long we keep them, and how users can request deletion.',
    approach: 'Label every personal and sensitive field across 4 privacy levels with clear masking rules, retention timelines, and a safe deletion process.',
    outcomes: ['Speed & Compliance Targets', '4-Level Privacy Classification', 'Data Retention & Erasure Policy'],
    remediationPhase: 'Phase A',
  },
  {
    id: 'GAP-03',
    priority: 'P0',
    title: 'Automated In-Repository Test Suites & CI/CD Quality Gate',
    steps: 'Steps 15, 26–28, 41, 45',
    gateImpact: 'Required for Gates G4 & G8',
    currentState: '130 database tests and 33 API tests have passed locally, but they are not yet inside the shared code repository or running automatically on GitHub.',
    impact: 'As teammates push new branches, broken code or accidental security issues could be merged without an automatic safety net.',
    approach: 'Place all database, data-quality, and API tests inside the repo and configure GitHub Actions to run builds, tests, and security scans automatically on every pull request.',
    outcomes: ['One-Command Test Runner', 'Automatic GitHub CI/CD Pipeline', 'Standard Pull Request Checklist'],
    remediationPhase: 'Phase B & E',
  },
  {
    id: 'GAP-04',
    priority: 'P1',
    title: 'Standard Interactive API Contract (OpenAPI 3.1)',
    steps: 'Steps 39, 41',
    gateImpact: 'Required for Gate G7',
    currentState: 'All backend APIs validate inputs properly, but there is no single standard API handbook that both frontend and backend teams share.',
    impact: 'Without a shared API contract, frontend and backend teammates can accidentally expect different field names or error formats.',
    approach: 'Create a standard OpenAPI 3.1 specification listing every endpoint, input/output shape, error message, and pagination rule.',
    outcomes: ['Complete OpenAPI 3.1 Spec', 'Clear Request/Response Examples', 'Automated Contract Verification'],
    remediationPhase: 'Phase D',
  },
  {
    id: 'GAP-05',
    priority: 'P1',
    title: 'Visual Status Flow Diagrams (State Machines) & Unified Business Rules',
    steps: 'Steps 05, 08, 11, 18',
    gateImpact: 'Required for Gates G2 & G3',
    currentState: 'Core status checks work for job applications, but 8 key workflows lack visual “allowed vs. blocked” transition maps and unified decision tables.',
    impact: 'Unclear status transitions or scattered rules between the database and app can cause inconsistent behavior as the team grows.',
    approach: 'Draw simple status flowcharts (state machines) for all 8 core workflows and publish one unified business rules guide with role decision tables.',
    outcomes: ['8 Visual Status Flowcharts', 'Unified Business Rules Guide', 'Role Decision Tables'],
    remediationPhase: 'Phase A & D',
  },
  {
    id: 'GAP-06',
    priority: 'P1',
    title: 'Single Product Plan (PRD), Written Competitor Matrix & Table Audit',
    steps: 'Steps 03, 32, 33, 35',
    gateImpact: 'Required for Gates G1 & G6',
    currentState: 'Product scope is spread across notes; early research on 8 platforms (LinkedIn, Naukri, Unstop, Monster, Chegg, Internshala, Upwork, Fiverr) was never written down formally; no summary shows which of the 281 tables are live today.',
    impact: 'Reviewers and new teammates cannot see the reasoning behind our workflows or easily tell what is live today versus planned for later releases.',
    approach: 'Publish one clear PRD with a “Not Doing” list, write down the 8-platform competitor comparison, label all 281 tables (Live vs. Planned), and add simple user acceptance checklists.',
    outcomes: ['Single Clear Product Plan (PRD)', '8-Platform Competitor Matrix', '281-Table Live vs. Planned Map', 'User Acceptance Checklists'],
    remediationPhase: 'Phase A & C',
  },
  {
    id: 'GAP-07',
    priority: 'P2',
    title: 'External Service Contracts, Auto-Synced Dictionary & Test Fixture',
    steps: 'Steps 13, 14, 19, 22, 25',
    gateImpact: 'Strengthens Gates G3 & G4',
    currentState: 'External services (email, payments, cloud storage) lack written integration guides; the data dictionary is updated manually; there is no small fixed test dataset.',
    impact: 'Manual dictionary updates can fall behind database changes, and bulk imports need a safe way to isolate and explain bad rows.',
    approach: 'Document all 9 external integrations, add an automatic dictionary sync check, create a small fixed test dataset, and add safe bulk-import validation.',
    outcomes: ['9 External Integration Guides', 'Auto-Verified Data Dictionary', 'Fixed Reference Test Dataset', 'Safe Bulk-Import Error Handling'],
    remediationPhase: 'Phase B & D',
  },
  {
    id: 'GAP-08',
    priority: 'P2',
    title: 'Decision Notes (ADRs), Goal Tree, AI Review Log & Live Health',
    steps: 'Steps 29, 30, 37, 38, 43, 45, 46',
    gateImpact: 'Strengthens Gates G5, G7 & G8',
    currentState: 'Why certain technical choices were picked, how the app handles outages, AI code review lessons, and live server speed monitoring are not yet formally tracked.',
    impact: 'Without live speed/error monitoring and a written decision log, it is harder to spot slowdowns early or learn from past issues.',
    approach: 'Write 8 short Decision Records, map a clear KPI Goal Tree, keep an AI code review checklist, rehearse a rollback, and add a lightweight server health endpoint.',
    outcomes: ['8 Architecture Decision Notes', 'Outage & Retry Fallback Guide', 'Business KPI Goal Tree', 'AI Review Log & Live Health Metrics'],
    remediationPhase: 'Phase C, D & E',
  },
];

export const PLAYBOOK_STEPS: PlaybookStep[] = [
  { num: '01', phase: 1, phaseName: 'Discover', name: 'Requirements Docket', status: 'PARTIAL', evidence: 'Core project scope & 82 delivery tasks defined', gap: 'No single numbered list of all product requirements', approach: 'Combine all goals, scope & open questions with IDs' },
  { num: '02', phase: 1, phaseName: 'Discover', name: 'Users, Personas & Roles', status: 'PARTIAL', evidence: '6 primary app roles (10 DB access roles) & permissions mapped', gap: 'Missing simple user persona cards & background jobs', approach: 'Create persona cards for the 6 main roles + specialized & system actors' },
  { num: '03', phase: 1, phaseName: 'Discover', name: 'Competitor & Feature Research', status: 'PARTIAL', evidence: 'Studied 8 portals (LinkedIn, Naukri, Unstop, Monster; Chegg, Internshala, Upwork, Fiverr) to design workflows & roles', gap: 'Research was done informally without saved comparison notes', approach: 'Write down the 8-portal comparison matrix with feature IDs' },
  { num: '04', phase: 1, phaseName: 'Discover', name: 'Quality & Speed Targets (NFR)', status: 'PARTIAL', evidence: 'Scale & security goals outlined', gap: 'No single table of numeric speed, privacy & accessibility targets', approach: 'Set clear measurable numbers for speed, DPDP & WCAG' },
  { num: '05', phase: 1, phaseName: 'Discover', name: 'End-to-End Workflows', status: 'PARTIAL', evidence: 'Core hiring, consultancy & gig flows live', gap: 'No visual flowcharts for cancellations, refunds & errors', approach: 'Draw all 6 workflows including failure & refund paths' },

  { num: '06', phase: 2, phaseName: 'Model', name: 'Identify Business Entities', status: 'COVERED', evidence: '281 tables finalized across all 11 business areas', gap: 'Add simple tracking IDs to each entity', approach: 'Auto-label all 281 entities from the live database' },
  { num: '07', phase: 2, phaseName: 'Model', name: 'Define Field Details', status: 'PARTIAL', evidence: '3,432 typed columns with built-in format checks', gap: 'Add clear units (e.g., annual salary) & examples', approach: 'Include units and sample values in the dictionary' },
  { num: '08', phase: 2, phaseName: 'Model', name: 'Status Lifecycles', status: 'PARTIAL', evidence: 'Basic status rules active on job applications', gap: 'No visual diagrams showing illegal status jumps', approach: 'Create allowed/blocked status maps for 8 key workflows' },
  { num: '09', phase: 2, phaseName: 'Model', name: 'Tables & Relationships', status: 'COVERED', evidence: 'Clean normalized DB + reporting warehouse + interactive ER map', gap: 'Capture key design reasons in one Decision Log', approach: 'Record design justifications in central Decision Log' },
  { num: '10', phase: 2, phaseName: 'Model', name: 'Data Dictionary v1', status: 'COVERED', evidence: 'Every table & column documented with zero blanks', gap: 'Keep it automatically synced with future updates', approach: 'Verify zero drift via automated check' },
  { num: '11', phase: 2, phaseName: 'Model', name: 'Data & Business Rules', status: 'PARTIAL', evidence: '4,390 database rules & triggers actively enforced', gap: 'No single list combining database rules and app rules', approach: 'Publish one unified rules catalogue with clear owners' },
  { num: '12', phase: 2, phaseName: 'Model', name: 'Privacy & Data Classification', status: 'PARTIAL', evidence: '100% RLS, strong password hashing & masked views active', gap: 'No field-by-field privacy label, retention or deletion plan', approach: 'Publish 4-tier privacy register & DPDP deletion policy' },

  { num: '13', phase: 3, phaseName: 'Prove', name: 'Data Size & Growth Profile', status: 'PARTIAL', evidence: 'Storage projection modeled up to 100M applications', gap: 'Missing per-table growth & seasonal traffic assumptions', approach: 'Document table growth & seasonal peaks clearly' },
  { num: '14', phase: 3, phaseName: 'Prove', name: 'Sample & Reference Dataset', status: 'PARTIAL', evidence: 'Realistic showcase & demo seeds working', gap: 'No tiny fixed dataset with pre-known expected answers', approach: 'Create a small fixed reference dataset for quick checks' },
  { num: '15', phase: 3, phaseName: 'Prove', name: 'Database Integrity Tests', status: 'PARTIAL', evidence: '130/130 database & privacy checks passed', gap: 'Test scripts need to be committed inside this repo', approach: 'Add positive & negative DB test suites inside the repo' },
  { num: '16', phase: 3, phaseName: 'Prove', name: 'Workflow-to-Table Check', status: 'PARTIAL', evidence: 'Module-level table mapping completed', gap: 'Missing step-by-step workflow vs. table checklist', approach: 'Verify every workflow step maps cleanly to its tables' },
  { num: '17', phase: 3, phaseName: 'Prove', name: 'Design Refinements & Log', status: 'PARTIAL', evidence: '3 safe additive updates applied & verified', gap: 'Decisions spread across reports; 5 billing policies open', approach: 'Keep one central Decision Log & close open policies' },
  { num: '18', phase: 3, phaseName: 'Prove', name: 'Business Rules v2', status: 'PARTIAL', evidence: 'Role & workflow rules enforced in DB and API', gap: 'Missing simple decision tables for multi-role access', approach: 'Add clear decision tables for complex role combinations' },
  { num: '19', phase: 3, phaseName: 'Prove', name: 'Zero-Drift Dictionary v2', status: 'PARTIAL', evidence: 'Dictionary & Studio metadata available', gap: 'No automatic script checking for dictionary drift', approach: 'Add automatic check comparing dictionary vs live DB' },
  { num: '20', phase: 3, phaseName: 'Prove', name: 'Rules & Speed Tests v2', status: 'PARTIAL', evidence: 'Simultaneous-user & 33 live API tests passing', gap: 'Not yet tagged with IDs or boundary edge cases in-repo', approach: 'Commit tagged rule & edge-case test suite in-repo' },
  { num: '21', phase: 3, phaseName: 'Prove', name: 'Frozen Baseline Database', status: 'COVERED', evidence: 'Clean export, 721 indexes, partitions, 4m12s restore', gap: 'Add paired undo script for the third additive update', approach: 'Ensure 100% of database updates have undo scripts' },

  { num: '22', phase: 4, phaseName: 'Platform', name: 'External System Connections', status: 'MISSING', evidence: '9 external services identified in planning', gap: 'No written rules for email, payment & storage sync', approach: 'Document contracts & retry rules for all 9 services' },
  { num: '23', phase: 4, phaseName: 'Platform', name: 'Full-Volume Realistic Data', status: 'COVERED', evidence: '22.05M realistic rows loaded & 100M growth modeled', gap: 'Keep linked to documented growth assumptions', approach: 'Maintain portable full backup as standard baseline' },
  { num: '24', phase: 4, phaseName: 'Platform', name: 'Environment Data Seeding', status: 'PARTIAL', evidence: 'Re-runnable seed scripts exist for roles & showcase', gap: 'Separate dev, test, and demo seed sets cleanly', approach: 'Organize clean environment profiles with one runner' },
  { num: '25', phase: 4, phaseName: 'Platform', name: 'Safe Bulk Data Import', status: 'MISSING', evidence: 'Batch tracking table ready in reporting schema', gap: 'No quarantine process for rejecting bad import rows', approach: 'Add bulk-import validator that logs rejected rows' },
  { num: '26', phase: 4, phaseName: 'Platform', name: 'Automated Data Quality Checks', status: 'PARTIAL', evidence: '16/16 Studio quality scorecards verified', gap: 'Not yet running automatically in GitHub CI', approach: 'Add one-command data quality check in CI' },
  { num: '27', phase: 4, phaseName: 'Platform', name: 'Automated Business Rule Tests', status: 'PARTIAL', evidence: '33 live API security & workflow tests passing', gap: 'Not yet running automatically in GitHub CI', approach: 'Move tests into repo and run on every push' },
  { num: '28', phase: 4, phaseName: 'Platform', name: 'Automated Speed & Recovery Tests', status: 'PARTIAL', evidence: 'Query benchmarks, 50-user stress & RTO drill complete', gap: 'Not automated in CI; add dependency security scan', approach: 'Add automated speed & package security checks in CI' },

  { num: '29', phase: 5, phaseName: 'Insight', name: 'Business Metrics (KPIs)', status: 'PARTIAL', evidence: 'Metric formulas & 16/16 Studio scorecards live', gap: 'Missing numbered KPI targets & visual Goal Tree', approach: 'Link everyday metrics to high-level business goals' },
  { num: '30', phase: 5, phaseName: 'Insight', name: 'Executive Dashboards', status: 'PARTIAL', evidence: 'Live role dashboards matching DB counts 1-to-1', gap: 'Missing automatic trend alerts & executive summary', approach: 'Add simple trend-drop alerts & leadership narrative' },

  { num: '31', phase: 6, phaseName: 'Specify', name: 'Prioritized User Stories', status: 'MISSING', evidence: 'Technical tasks listed in roadmap', gap: 'No plain-English user stories with clear pass criteria', approach: 'Write prioritized user stories in simple Given/When/Then' },
  { num: '32', phase: 6, phaseName: 'Specify', name: 'Product Requirements Doc (PRD)', status: 'MISSING', evidence: 'Product details spread across multiple notes', gap: 'No single product plan with a clear “Not Doing” list', approach: 'Consolidate vision, users, goals & scope into one PRD' },
  { num: '33', phase: 6, phaseName: 'Specify', name: 'Features vs. Database Check', status: 'PARTIAL', evidence: 'Core active modules mapped to tables', gap: 'Remaining dormant tables not labeled Active vs Planned', approach: 'Classify all 281 tables clearly as Live or Planned' },
  { num: '34', phase: 6, phaseName: 'Specify', name: 'End-to-End Traceability Matrix', status: 'MISSING', evidence: 'Not yet created', gap: 'No master link connecting requirements → tests → KPIs', approach: 'Auto-generate traceability table from artifact IDs' },
  { num: '35', phase: 6, phaseName: 'Specify', name: 'User Acceptance Checks (UAT)', status: 'PARTIAL', evidence: '10 live demo accounts ready for walkthroughs', gap: 'No formal business-language sign-off checklists', approach: 'Create simple UAT sign-off checklists per user role' },

  { num: '36', phase: 7, phaseName: 'Design', name: 'Interactive Prototype & Feedback', status: 'PARTIAL', evidence: 'Live web app & Studio visuals built and refined', gap: 'Design feedback not logged against user stories', approach: 'Keep a clean log of UX improvements by story ID' },
  { num: '37', phase: 7, phaseName: 'Design', name: 'Architecture Decision Records', status: 'PARTIAL', evidence: 'System & security architecture documented', gap: 'Missing written notes on rejected options & trade-offs', approach: 'Write 8 concise ADRs explaining key tech choices' },
  { num: '38', phase: 7, phaseName: 'Design', name: 'High-Level Design (HLD)', status: 'PARTIAL', evidence: 'Visual system layout & module responsibilities', gap: 'Missing clear behavior when external services fail', approach: 'Add simple failure, retry & fallback design table' },
  { num: '39', phase: 7, phaseName: 'Design', name: 'Detailed API Spec (OpenAPI)', status: 'MISSING', evidence: 'Backend routes validate requests cleanly', gap: 'No standard OpenAPI 3.1 handbook for all endpoints', approach: 'Publish OpenAPI 3.1 contract for frontend & backend' },
  { num: '40', phase: 7, phaseName: 'Design', name: 'Functional Feature Tests', status: 'PARTIAL', evidence: 'Core positive & negative API tests working', gap: 'Add systematic edge-case & limit tests', approach: 'Test exact input limits (min/max values, empty pages)' },
  { num: '41', phase: 7, phaseName: 'Design', name: 'Security & API Contract Tests', status: 'PARTIAL', evidence: 'Strong DB & API security tests working', gap: 'Add OWASP security checks & OpenAPI contract tests', approach: 'Automate OWASP & OpenAPI contract checks in repo' },

  { num: '42', phase: 8, phaseName: 'Release', name: 'Clean Code & Version Control', status: 'COVERED', evidence: 'Zero-error builds & secret-safe Git setup ready', gap: 'Link teammate pull requests to story IDs', approach: 'Add simple PR checklist template in GitHub' },
  { num: '43', phase: 8, phaseName: 'Release', name: 'AI Code Review & Safety Scans', status: 'PARTIAL', evidence: 'Live testing caught past schema & access bugs', gap: 'No written AI review log or automatic security scans', approach: 'Log common AI pitfalls & run security scans in CI' },
  { num: '44', phase: 8, phaseName: 'Release', name: 'Test Runs & Defect Tracking', status: 'PARTIAL', evidence: 'Detailed test reports saved after every milestone', gap: 'Link each fixed bug to the step that prevents it', approach: 'Track root causes so the same bug never repeats' },
  { num: '45', phase: 8, phaseName: 'Release', name: 'Safe Release & CI/CD Rollback', status: 'PARTIAL', evidence: 'Portable backup & 4m12s recovery drill verified', gap: 'No automated CI/CD pipeline or rehearsed rollback checklist', approach: 'Add GitHub Actions CI/CD & rehearse rollback drill' },
  { num: '46', phase: 8, phaseName: 'Release', name: 'Live Monitoring & Learning', status: 'MISSING', evidence: 'Business dashboards live and accurate', gap: 'No live speed/error alerts or post-launch review', approach: 'Add server health metrics & Cycle-1 review notes' },
];

export const REMEDIATION_PHASES: RemediationPhase[] = [
  {
    code: 'Phase A',
    title: 'Requirements, State Machines & Privacy',
    gatesClosed: 'G1 & G2',
    focus: 'Put all product goals, user personas, status flowcharts, and privacy compliance into clear, structured guides.',
    outcomes: [
      'One numbered Requirements List covering all platform goals',
      'Simple Persona Cards for the 6 primary roles (+ specialized DB roles) & formal written 8-portal competitor matrix',
      'Clear numeric targets for speed, privacy (DPDP), and accessibility (WCAG)',
      'Visual status flowcharts (state machines) for 8 core workflows & role decision tables',
      'Field-by-field Privacy Register covering masking, retention, and deletion',
    ],
    exitCriteria: 'Every requirement has an ID and owner; every personal field has a privacy & retention rule; every workflow defines allowed and blocked status changes.',
  },
  {
    code: 'Phase B',
    title: 'Auto-Synced Dictionary & Test Suites',
    gatesClosed: 'G3',
    focus: 'Ensure the data dictionary can never drift out of sync with the database, and package database integrity checks cleanly inside the repo.',
    outcomes: [
      'Complete 281-table catalogue with clear IDs & growth/seasonality notes',
      'Step-by-step Workflow × Table checklist confirming full coverage',
      'Automatic check verifying zero drift between dictionary and live database',
      'Small fixed Reference Dataset + committed database integrity test suite',
    ],
    exitCriteria: 'Zero dictionary drift confirmed automatically; automated database integrity tests pass cleanly inside the repo.',
  },
  {
    code: 'Phase C',
    title: 'Product Plan (PRD), KPI Tree & Traceability',
    gatesClosed: 'G5 & G6',
    focus: 'Unify the product vision into one clear PRD, connect operational numbers to business goals, and auto-link every requirement to its proof.',
    outcomes: [
      'Numbered KPI Catalogue & visual Goal Tree linking daily metrics to outcomes',
      'Short executive narrative & automatic alerts for sudden trend drops',
      'Prioritized plain-English User Stories with clear pass/fail checks',
      'Single Product Requirements Document with an explicit “Not Doing” list',
      '281-table Live vs. Planned audit, auto-generated Traceability Table & UAT checklists',
    ],
    exitCriteria: 'Every must-have feature traces cleanly from requirement to table, rule, test, and business KPI with zero unexplained gaps.',
  },
  {
    code: 'Phase D',
    title: 'OpenAPI 3.1 Contract, Integrations & ADRs',
    gatesClosed: 'G7',
    focus: 'Keep frontend and backend teams 100% aligned with a shared OpenAPI 3.1 handbook, clear outage fallbacks, and written technical decisions.',
    outcomes: [
      'Central Decision Log & 8 concise Architecture Decision Records (with pros/cons)',
      'Clear integration guides for all 9 external services (email, payments, storage, etc.)',
      'System blueprint showing exactly how retries, timeouts, and fallbacks work',
      'Standard interactive OpenAPI 3.1 specification for every API endpoint',
    ],
    exitCriteria: 'Every speed/security target maps to a design decision; the OpenAPI 3.1 contract matches the live backend 100%.',
  },
  {
    code: 'Phase E',
    title: 'Automated CI/CD Pipeline & Live Health',
    gatesClosed: 'G4 & G8',
    focus: 'Turn on automatic builds, tests, and security scans on GitHub, rehearse safe rollbacks, and monitor live server health.',
    outcomes: [
      'One-command test runner covering data quality, API rules, security & speed',
      'GitHub Actions CI/CD pipeline checking builds, tests, security & secret leaks on every PR',
      'Safe bulk-import validation & AI code review checklist',
      'Rehearsed rollback drill, live server speed/error monitoring & Cycle-1 review',
    ],
    exitCriteria: 'All automated suites pass in GitHub CI/CD; rollback rehearsed safely on a test copy; live speed & error monitoring active.',
  },
];
