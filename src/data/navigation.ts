export type DocumentationPage = {
  id: string;
  label: string;
  description: string;
  icon: string;
};

export type DocumentationGroup = {
  label: string;
  pages: DocumentationPage[];
};

export type DocumentationService = {
  id: string;
  label: string;
  shortLabel: string;
  version: string;
  description: string;
  available: boolean;
  home: string;
};

export const documentationServices: DocumentationService[] = [
  {
    id: 'telegram',
    label: 'Telegram Bot',
    shortLabel: 'Telegram',
    version: 'Bot API 10.3',
    description: '@bmhien/bot SDK, Visual Flow, webhook, and polling',
    available: true,
    home: 'overview',
  },
  {
    id: 'discord',
    label: 'Discord Bot',
    shortLabel: 'Discord',
    version: 'Planned',
    description: 'A separate adapter will be documented here when it is ready',
    available: false,
    home: 'overview',
  },
];

export const telegramNavigation: DocumentationGroup[] = [
  {
    label: 'Getting started',
    pages: [
      { id: 'overview', label: 'Overview', description: 'SDK capabilities and coverage', icon: 'home' },
      { id: 'quick-start', label: 'Quick start', description: 'Build the first command and callback', icon: 'rocket' },
      { id: 'project-structure', label: 'Project structure', description: 'Files and bot.config.json', icon: 'files' },
    ],
  },
  {
    label: 'Core SDK',
    pages: [
      { id: 'events', label: 'Events & commands', description: 'Commands, callbacks, and updates', icon: 'zap' },
      { id: 'context', label: 'Context & templates', description: 'Normalized handler data', icon: 'braces' },
      { id: 'flow-functions', label: 'Flow functions', description: 'Reusable functions across project modules', icon: 'workflow' },
      { id: 'client', label: 'Telegram client', description: 'Client, exports, and request options', icon: 'send' },
      { id: 'helpers', label: 'Convenience helpers', description: 'Messages, media, chats, and actions', icon: 'list' },
      { id: 'recipes', label: 'Common recipes', description: 'Callbacks, uploads, and moderation', icon: 'check' },
      { id: 'files', label: 'Files & uploads', description: 'Multipart uploads and downloads', icon: 'upload' },
    ],
  },
  {
    label: 'Visual builder',
    pages: [
      { id: 'visual-flow', label: 'Visual Flow', description: 'Code and canvas synchronization', icon: 'workflow' },
    ],
  },
  {
    label: 'Delivery',
    pages: [
      { id: 'webhook', label: 'Webhook', description: 'Framework-neutral HTTP delivery', icon: 'webhook' },
      { id: 'polling', label: 'Long polling', description: 'Local update delivery', icon: 'refresh' },
      { id: 'security', label: 'Security', description: 'Tokens, verification, and safe logging', icon: 'shield' },
    ],
  },
  {
    label: 'Reference',
    pages: [
      { id: 'methods', label: 'Bot API methods', description: 'All 185 supported method names', icon: 'list' },
      { id: 'updates', label: 'Update types', description: 'All 27 supported updates', icon: 'radio' },
      { id: 'errors', label: 'Errors & limits', description: 'Validation and retry metadata', icon: 'alert' },
    ],
  },
];

export const navigationByService: Record<string, DocumentationGroup[]> = {
  telegram: telegramNavigation,
};

export const telegramPages = telegramNavigation.flatMap((group) => group.pages);

export function docsRoute(service: string, page: string, query = '') {
  return `#/${service}/${page}${query ? `?${query}` : ''}`;
}
