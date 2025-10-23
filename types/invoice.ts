export interface InvoiceItem {
  id: string;
  description: string;
  Quantity: number | string;
  rate: number | string;
  amount: number;
}

export interface InvoiceData {
  invoiceNumber: string;
  date: string;
  fromName: string;
  fromEmail: string;
  toName: string;
  toEmail: string;
  taxRate: number | string;
  items: InvoiceItem[];
  subtotal: number;
  taxAmount: number;
  total: number;
}
