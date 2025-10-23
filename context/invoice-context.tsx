"use client";

import { calculateTotals } from "@/utils/calculations";
import { initialInvoiceData } from "@/lib/constants";
import { InvoiceData, InvoiceItem } from "@/types/invoice";
import { createContext, useContext, useState } from "react";

interface InvoiceContextType {
  invoice: InvoiceData;
  updateInvoice?: (data: Partial<InvoiceData>) => void;
  addItem: () => void;
  removeItem: (index: number) => void;
  updateItem: (
    index: number,
    field: keyof InvoiceItem,
    value: string | number
  ) => void;
}

const InvoiceContext = createContext<InvoiceContextType | undefined>(undefined);

export function InvoiceProvider({ children }: { children: React.ReactNode }) {
  const [invoice, setInvoice] = useState<InvoiceData>(initialInvoiceData);

  const updateInvoice = (data: Partial<InvoiceData>) => {
    const newInvoice = { ...invoice, ...data };

    if (data.items || data.taxRate !== undefined) {
      const { subtotal, taxAmount, total } = calculateTotals(
        data.items || invoice.items,
        data.taxRate !== undefined ? data.taxRate : invoice.taxRate
      );
      newInvoice.subtotal = subtotal;
      newInvoice.taxAmount = taxAmount;
      newInvoice.total = total;
    }

    setInvoice(newInvoice);
  };

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: "",
      Quantity: 1,
      rate: 0,
      amount: 0,
    };
    updateInvoice({ items: [...invoice.items, newItem] });
  };

  const removeItem = (index: number) => {
    if (invoice.items.length > 1) {
      const newItems = invoice.items.filter((_, i) => i !== index);
      updateInvoice({ items: newItems });
    }
  };

  const updateItem = (
    index: number,
    field: keyof InvoiceItem,
    value: string | number
  ) => {
    const newItems = [...invoice.items];
    newItems[index] = { ...newItems[index], [field]: value };
    if (field === "Quantity" || field === "rate") {
      const quantityValue = newItems[index].Quantity;
      const rateValue = newItems[index].rate;

      let quantity: number;
      if (typeof quantityValue === "string") {
        quantity = quantityValue === "" ? 0 : Number(quantityValue);
      } else {
        quantity = quantityValue;
      }

      let rate: number;
      if (typeof rateValue === "string") {
        rate = rateValue === "" ? 0 : Number(rateValue);
      } else {
        rate = rateValue;
      }

      newItems[index].amount = quantity * rate;
    }

    updateInvoice({ items: newItems });
  };

  return (
    <InvoiceContext.Provider
      value={{ invoice, updateInvoice, addItem, removeItem, updateItem }}
    >
      {children}
    </InvoiceContext.Provider>
  );
}

export function useInvoice() {
  const context = useContext(InvoiceContext);
  if (context === undefined) {
    throw new Error("useInvoice must be used within an InvoiceProvider");
  }
  return context;
}
