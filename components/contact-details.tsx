import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useInvoice } from "@/context/invoice-context";

export default function ContactDetails() {
  const { invoice, updateInvoice } = useInvoice();
  return (
    <Card>
      <CardHeader>
        <CardTitle>Invoice Details</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <div className="space-y-4">
          <h3 className="font-medium">From [Your Details]</h3>
          <div>
            <Label htmlFor="fromName">Name</Label>
            <Input
              id="fromName"
              placeholder="Your name or company"
              value={invoice.fromName}
              onChange={(e) => updateInvoice({ fromName: e.target.value })}
            ></Input>
          </div>
          <div>
            <Label htmlFor="fromEmail">Email</Label>
            <Input
              id="fromEmail"
              placeholder="your@email.com"
              value={invoice.fromEmail}
              onChange={(e) => updateInvoice({ fromEmail: e.target.value })}
            ></Input>
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="font-medium">To [Client Details]</h3>
          <div>
            <Label htmlFor="fromName">Name</Label>
            <Input
              id="fromName"
              placeholder="Client name or company"
              value={invoice.toName}
              onChange={(e) => updateInvoice({ toName: e.target.value })}
            ></Input>
          </div>
          <div>
            <Label htmlFor="toEmail">Email</Label>
            <Input
              id="toEmail"
              placeholder="client@email.com"
              value={invoice.toEmail}
              onChange={(e) => updateInvoice({ toEmail: e.target.value })}
            ></Input>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
