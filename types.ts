import React from 'react';

export enum Page {
  HOME = 'HOME',
  AUTH_SIM = 'AUTH_SIM',
  SQLI_DEMO = 'SQLI_DEMO',
  XSS_DEMO = 'XSS_DEMO',
  PROJECT_FILES = 'PROJECT_FILES'
}

export interface NavItem {
  id: Page;
  label: string;
  icon: React.ReactNode;
}