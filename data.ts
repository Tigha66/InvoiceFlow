import type { Invoice, Client, Template } from './types';

export const initialInvoices: Invoice[] = [
    {
      id: 'INV-001',
      clientName: 'Acme Corp',
      clientId: 'C-001',
      amount: 2500.00,
      status: 'paid',
      dueDate: '2025-05-28',
      createdDate: '2025-05-14',
      recurring: true,
      frequency: 'monthly',
      items: [{id: '1', description: 'Consulting Services', quantity: 25, rate: 100}]
    },
    {
      id: 'INV-002',
      clientName: 'TechStart LLC',
      clientId: 'C-002',
      amount: 1200.00,
      status: 'overdue',
      dueDate: '2025-05-25',
      createdDate: '2025-05-11',
      recurring: false,
      items: [{id: '1', description: 'Web Development', quantity: 1, rate: 1200}]
    },
    {
      id: 'INV-003',
      clientName: 'Creative Agency',
      clientId: 'C-003',
      amount: 3200.00,
      status: 'sent',
      dueDate: '2025-06-15',
      createdDate: '2025-06-01',
      recurring: true,
      frequency: 'weekly',
      items: [{id: '1', description: 'UI/UX Design Mockups', quantity: 4, rate: 800}]
    },
    {
      id: 'INV-004',
      clientName: 'Innovate Inc.',
      clientId: 'C-004',
      amount: 550.00,
      status: 'draft',
      dueDate: '2025-07-01',
      createdDate: '2025-06-20',
      recurring: false,
      items: [{id: '1', description: 'Logo Design', quantity: 1, rate: 550}]
    }
  ];

export const initialClients: Client[] = [
    {
      id: 'C-001',
      name: 'Acme Corp',
      email: 'billing@acme.com',
      phone: '+1 (555) 123-4567',
      address: '123 Business St, NY 10001',
      totalInvoiced: 7500.00,
    },
    {
      id: 'C-002',
      name: 'TechStart LLC',
      email: 'finance@techstart.com',
      phone: '+1 (555) 987-6543',
      address: '456 Innovation Ave, CA 94105',
      totalInvoiced: 4800.00,
    },
    {
        id: 'C-003',
        name: 'Creative Agency',
        email: 'accounts@creative.io',
        phone: '+44 20 7946 0958',
        address: '789 Design Blvd, London EC1V 2NX',
        totalInvoiced: 12800.00,
    },
    {
        id: 'C-004',
        name: 'Innovate Inc.',
        email: 'payments@innovate.co',
        phone: '+1 (555) 246-8135',
        address: '101 Future Drive, TX 73301',
        totalInvoiced: 3200.00,
    }
  ];

export const initialTemplates: Template[] = [
    {
      id: 'T-001',
      name: 'Standard Service',
      description: 'General consulting services',
      items: [{id: '1', description: 'Consulting', quantity: 1, rate: 125}],
      taxRate: 8.5,
      currency: 'USD'
    },
    {
      id: 'T-002',
      name: 'Web Development',
      description: 'Website and app development',
      items: [{id: '1', description: 'Hourly Development', quantity: 1, rate: 150}],
      taxRate: 8.5,
      currency: 'USD'
    }
  ];
