export interface HelpArticle {
  id: string;
  title: string;
  category: string;
  tags: string[];
  content: string;
}

export const helpArticles: HelpArticle[] = [
  {
    id: 'KB001',
    title: 'How to reset your password',
    category: 'Account',
    tags: ['password', 'login', 'reset', 'forgot'],
    content:
      'Open the CloudDesk login page and select Forgot Password. Enter your registered email address. Follow the password-reset link sent to your inbox. The link expires after 30 minutes. If you do not receive the email, check your spam folder.',
  },
  {
    id: 'KB002',
    title: 'How to update your account details',
    category: 'Account',
    tags: ['profile', 'email', 'name', 'account'],
    content:
      'Sign in to CloudDesk and open Settings, then Profile. Update the permitted account details and save your changes. For a registered email address change, contact the support team for identity verification.',
  },
  {
    id: 'KB003',
    title: 'Understanding subscription plans',
    category: 'Billing',
    tags: ['subscription', 'plan', 'pricing', 'upgrade'],
    content:
      'CloudDesk offers Starter, Professional and Business subscription plans. Open Settings and Billing to review your current plan and available features. Plan availability and pricing depend on the selected subscription.',
  },
  {
    id: 'KB004',
    title: 'Where can I find my invoice?',
    category: 'Billing',
    tags: ['invoice', 'payment', 'receipt', 'billing'],
    content:
      'Open Settings, then Billing and Invoice History. Select the relevant billing period to view the invoice. If an invoice is missing, contact support with your registered email and billing period. Do not share full payment-card details.',
  },
  {
    id: 'KB005',
    title: 'Troubleshooting login problems',
    category: 'Technical Support',
    tags: ['login', 'error', 'browser', 'troubleshooting'],
    content:
      'Check your internet connection, confirm that you are using the registered email address, and verify your password. Clear browser cache or try a private browser window. If the problem continues, contact support and provide the error message. Never share your password.',
  },
  {
    id: 'KB006',
    title: 'How to contact human support',
    category: 'Support',
    tags: ['human', 'agent', 'contact', 'escalation'],
    content:
      'If the knowledge base does not resolve your problem, contact the CloudDesk support team through the Help Centre. Include a short description of the issue, the affected feature and any non-sensitive error message. A support representative will review your request.',
  },
];
