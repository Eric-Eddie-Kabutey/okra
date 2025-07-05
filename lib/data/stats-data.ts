import type { Stat } from '@/types/stat';

export const STATS_DATA: Stat[] = [
  { id: 'uptime', value: 99.9, suffix: '%', label: 'Bank uptime' },
  { id: 'businesses', value: 400, suffix: '+', label: 'Businesses building with Okra' },
  { id: 'integrations', value: 20, suffix: '+', label: 'Integrations options' },
  { id: 'audits', value: 10, suffix: '+', label: 'Compliance audits' },
];