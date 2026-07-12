import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  real,
  serial,
} from 'drizzle-orm/pg-core'

// --- Better Auth required tables -------------------------------------------

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name'),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt').notNull(),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow(),
})

// --- App ESG Tables --------------------------------------------------------

export const carbonRecord = pgTable('carbon_record', {
  id: text('id').primaryKey().default(''),
  userId: text('userId').notNull().references(() => user.id, { onDelete: 'cascade' }),
  emissionType: text('emissionType').notNull(), // SCOPE1, SCOPE2, SCOPE3
  source: text('source').notNull(), // Travel, Energy, Manufacturing, etc
  quantity: real('quantity').notNull(),
  unit: text('unit').notNull(),
  emissionFactor: real('emissionFactor').notNull(),
  totalEmission: real('totalEmission').notNull(),
  offsetQuantity: real('offsetQuantity'),
  offsetMethod: text('offsetMethod'),
  recordedDate: timestamp('recordedDate').notNull(),
  verificationDate: timestamp('verificationDate'),
  verified: boolean('verified').default(false),
  notes: text('notes'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const esgGoal = pgTable('esg_goal', {
  id: text('id').primaryKey().default(''),
  userId: text('userId').notNull().references(() => user.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  description: text('description'),
  goalType: text('goalType').notNull(), // ENVIRONMENTAL, SOCIAL, GOVERNANCE
  subCategory: text('subCategory'),
  targetValue: real('targetValue').notNull(),
  currentValue: real('currentValue').default(0),
  unit: text('unit').notNull(),
  startDate: timestamp('startDate').notNull(),
  targetDate: timestamp('targetDate').notNull(),
  actualCompletion: timestamp('actualCompletion'),
  status: text('status').default('IN_PROGRESS'), // IN_PROGRESS, COMPLETED, FAILED, PAUSED
  priority: text('priority').default('MEDIUM'), // HIGH, MEDIUM, LOW
  progressPercentage: real('progressPercentage').default(0),
  notes: text('notes'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const governancePolicy = pgTable('governance_policy', {
  id: text('id').primaryKey().default(''),
  userId: text('userId').notNull().references(() => user.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  description: text('description'),
  category: text('category').notNull(), // COMPLIANCE, ETHICS, RISK_MGMT, BOARD, TRANSPARENCY
  content: text('content').notNull(),
  version: integer('version').default(1),
  status: text('status').default('ACTIVE'), // DRAFT, ACTIVE, ARCHIVED, RETIRED
  effectiveDate: timestamp('effectiveDate').notNull(),
  reviewDate: timestamp('reviewDate'),
  nextReviewDate: timestamp('nextReviewDate'),
  approvedBy: text('approvedBy'),
  approvalDate: timestamp('approvalDate'),
  attachmentUrl: text('attachmentUrl'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const environmentalMetric = pgTable('environmental_metric', {
  id: text('id').primaryKey().default(''),
  name: text('name').notNull(),
  category: text('category').notNull(), // ENERGY, WATER, WASTE, EMISSIONS, BIODIVERSITY
  value: real('value').notNull(),
  unit: text('unit').notNull(),
  targetValue: real('targetValue'),
  actualValue: real('actualValue'),
  variance: real('variance'),
  recordedDate: timestamp('recordedDate').notNull().defaultNow(),
  department: text('department'),
  source: text('source'), // Manual, API, IOT_Device
  verified: boolean('verified').default(false),
  notes: text('notes'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const socialCompliance = pgTable('social_compliance', {
  id: text('id').primaryKey().default(''),
  complianceType: text('complianceType').notNull(), // LABOR_RIGHTS, DIVERSITY, HEALTH_SAFETY, COMMUNITY
  title: text('title').notNull(),
  description: text('description'),
  requirement: text('requirement'),
  status: text('status').default('PENDING'), // PENDING, COMPLIANT, NON_COMPLIANT, IN_PROGRESS
  lastAuditDate: timestamp('lastAuditDate'),
  nextAuditDate: timestamp('nextAuditDate'),
  auditResult: text('auditResult'),
  evidenceUrl: text('evidenceUrl'),
  notes: text('notes'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const sustainabilityReport = pgTable('sustainability_report', {
  id: text('id').primaryKey().default(''),
  reportingPeriod: text('reportingPeriod').notNull(), // Q1, Q2, Q3, Q4, ANNUAL
  year: integer('year').notNull(),
  totalEmissions: real('totalEmissions'),
  renewableEnergy: real('renewableEnergy'),
  wasteRecycled: real('wasteRecycled'),
  esgScore: real('esgScore'),
  environmentalScore: real('environmentalScore'),
  socialScore: real('socialScore'),
  governanceScore: real('governanceScore'),
  summaryText: text('summaryText'),
  highlightsText: text('highlightsText'),
  publishedDate: timestamp('publishedDate'),
  status: text('status').default('DRAFT'), // DRAFT, PUBLISHED, ARCHIVED
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})
