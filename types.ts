export type InvoiceStatus = 'paid' | 'sent' | 'overdue' | 'draft';
export type InvoiceFrequency = 'monthly' | 'weekly' | 'quarterly' | 'yearly';

export interface Invoice {
  id: string;
  clientName: string;
  clientId: string;
  amount: number;
  status: InvoiceStatus;
  dueDate: string;
  createdDate: string;
  items: InvoiceItem[];
  recurring: boolean;
  frequency?: InvoiceFrequency;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  totalInvoiced: number;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  items: InvoiceItem[];
  taxRate: number;
  currency: string;
}

export interface User {
  email: string;
  name: string;
}
