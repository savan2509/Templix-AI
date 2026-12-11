// Enriched invoice template documents. Each document is intentionally distinct
// in its sections and line-item table so no two invoices render alike.

export const invoicesTemplates = [
  {
    id: "invoice-freelancer",
    slug: "invoice-freelancer",
    title: "Freelancer Invoice Template",
    description: "Professional invoice layout for freelancers, designers, and developers to bill clients for flat-rate project work.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Freelancer Invoice Template",
      fields: ["companyName", "companyEmail", "clientName", "clientEmail", "invoiceNumber", "invoiceDate", "dueDate", "projectName", "milestone", "subtotal", "tax", "total", "amountDue", "paymentMethod", "paymentTerms"],
      layout: {
        header: "FREELANCER INVOICE",
        footer: "Thank you for your business!"
      },
      styles: { primaryColor: "#4f46e5", secondaryColor: "#1e1b4b", layoutVariant: 4, headingStyle: 1 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "FREELANCER INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Issued: {{invoiceDate}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Freelancer: " }, { type: "text", text: "{{companyName}} ({{companyEmail}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}} ({{clientEmail}})" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Project: " }, { type: "text", text: "{{projectName}} — {{milestone}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Project Deliverables" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Deliverable" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Rate" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "UI/UX design & wireframes" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,200" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,200" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Frontend build (Next.js)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,800" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,800" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "API & database integration" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,000" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,000" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Revision rounds (2 included)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$125" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$250" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Payment: " }, { type: "text", text: "{{paymentMethod}} — {{paymentTerms}}." }] }
        ]
      }
    }
  },
  {
    id: "invoice-small-business",
    slug: "invoice-small-business",
    title: "Small Business Invoice Template",
    description: "Classic invoice format for retail stores, boutique shops, and local business products and services.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Small Business Invoice Template",
      fields: ["companyName", "businessAddress", "clientName", "billingAddress", "invoiceNumber", "invoiceDate", "dueDate", "subtotal", "shippingCost", "taxAmount", "grandTotal", "amountDue"],
      layout: {
        header: "SMALL BUSINESS INVOICE",
        footer: "Terms: Due within 30 days. Thank you for your business!"
      },
      styles: { primaryColor: "#e11d48", secondaryColor: "#4c0519", layoutVariant: 5, headingStyle: 1 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "SMALL BUSINESS INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Date: {{invoiceDate}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Store: " }, { type: "text", text: "{{companyName}}, {{businessAddress}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Customer: " }, { type: "text", text: "{{clientName}}, {{billingAddress}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Items Purchased" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Item / SKU" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Unit Price" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Line Total" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Premium Widget Pack (WDG-PRO-500)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "12" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$24.99" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$299.88" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Gift Wrapping Service (GFT-01)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "12" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$3.50" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$42.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Loyalty Member Discount" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "-$50.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "-$50.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Shipping: " }, { type: "text", text: "{{shippingCost}}    Sales Tax: {{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Grand Total: " }, { type: "text", text: "{{grandTotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Note: " }, { type: "text", text: "Payment is due within 30 days of invoice date. We appreciate your support of our business!" }] }
        ]
      }
    }
  },
  {
    id: "invoice-consulting",
    slug: "invoice-consulting",
    title: "Consulting Invoice Template",
    description: "Professional hourly or retainer billing format for consultants and management strategists.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Consulting Invoice Template",
      fields: ["companyName", "companyEmail", "clientName", "clientCompany", "invoiceNumber", "invoiceDate", "dueDate", "consultingPackage", "hourlyRate", "subtotal", "tax", "total", "amountDue", "paymentTerms"],
      layout: {
        header: "CONSULTING INVOICE",
        footer: "Please send payment via bank wire transfer. Net 30 terms."
      },
      styles: { primaryColor: "#059669", secondaryColor: "#064e3b", layoutVariant: 0, headingStyle: 2 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "CONSULTING INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Issued: {{invoiceDate}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Advisory Firm: " }, { type: "text", text: "{{companyName}} ({{companyEmail}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}, {{clientCompany}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Engagement: " }, { type: "text", text: "{{consultingPackage}} at {{hourlyRate}}/hour" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Advisory Hours Billed" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Activity" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Hours" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Rate" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Discovery & stakeholder interviews" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "4" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$150.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$600.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Market & competitive analysis" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "6" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$150.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$900.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Strategy roadmap & presentation" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "6" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$150.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$900.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal (16 hrs): " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Terms: " }, { type: "text", text: "{{paymentTerms}}. Remit by bank wire transfer; wire details provided under separate cover." }] }
        ]
      }
    }
  },
  {
    id: "invoice-contractor",
    slug: "invoice-contractor",
    title: "Contractor Invoice Template",
    description: "Itemized billing format for contractors, carpenters, and construction projects mapping labor and materials.",
    isPremium: true,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Contractor Invoice Template",
      fields: ["companyName", "licenseNumber", "clientName", "propertyAddress", "invoiceNumber", "dueDate", "workDescription", "materialCost", "laborCost", "equipmentCost", "subtotal", "tax", "taxAmount", "total", "amountDue", "warranty"],
      layout: {
        header: "CONTRACTOR INVOICE",
        footer: "Warranties apply as specified in master services construction contracts."
      },
      styles: { primaryColor: "#ea580c", secondaryColor: "#431407", layoutVariant: 1, headingStyle: 2 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "CONTRACTOR BILLING" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Payment Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Contractor: " }, { type: "text", text: "{{companyName}} (License {{licenseNumber}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Job Site: " }, { type: "text", text: "{{propertyAddress}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Scope: " }, { type: "text", text: "{{workDescription}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Labor & Materials" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Line Item" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Detail" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Demolition & site prep" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "24 labor hrs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,680.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Framing & cabinetry labor" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "96 labor hrs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$6,720.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Materials (lumber, fixtures, tile)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Itemized" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{materialCost}}" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Equipment rental (dumpster, lift)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "5 days" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{equipmentCost}}" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Labor Subtotal: " }, { type: "text", text: "{{laborCost}}    Materials: {{materialCost}}    Equipment: {{equipmentCost}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Warranty: " }, { type: "text", text: "{{warranty}}. Final payment due upon walkthrough and lien-waiver signing." }] }
        ]
      }
    }
  },
  {
    id: "invoice-graphic-designer",
    slug: "invoice-graphic-designer",
    title: "Graphic Designer Invoice Template",
    description: "Creative styled invoice template tailored for visual designers, illustrators, and branding agencies.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Graphic Designer Invoice Template",
      fields: ["companyName", "clientName", "invoiceNumber", "invoiceDate", "designProject", "fileFormat", "licenseType", "numberOfRevisions", "designFee", "additionalCharges", "total", "amountDue"],
      layout: {
        header: "DESIGN SERVICES INVOICE",
        footer: "All raw design assets delivered upon receipt of full payment."
      },
      styles: { primaryColor: "#db2777", secondaryColor: "#4d0728", layoutVariant: 2, headingStyle: 2 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "DESIGN INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Date: {{invoiceDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Studio: " }, { type: "text", text: "{{companyName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Project: " }, { type: "text", text: "{{designProject}} â€” License: {{licenseType}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Creative Services" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Design Item" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Deliverable" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Logo suite & mark design" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3 concepts" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,400.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Business card & stationery" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Print-ready" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$600.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Brand guidelines document" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "24-page PDF" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,200.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Additional revisions" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2 extra rounds" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{additionalCharges}}" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Design Fee: " }, { type: "text", text: "{{designFee}}    Revisions Included: {{numberOfRevisions}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Delivery: " }, { type: "text", text: "Editable source files ({{fileFormat}}) released once payment clears. Thank you for creating with us!" }] }
        ]
      }
    }
  },
  {
    id: "invoice-web-developer",
    slug: "invoice-web-developer",
    title: "Web Developer Invoice Template",
    description: "Detailed billing layout for web developers, programmers, and software development agencies.",
    isPremium: true,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Web Developer Invoice Template",
      fields: ["companyName", "clientName", "invoiceNumber", "dueDate", "developmentPhase", "featureDelivered", "repositoryLink", "hourlyRate", "subtotal", "total", "amountDue", "maintenancePlan"],
      layout: {
        header: "DEVELOPER BILLING STATEMENT",
        footer: "Code repositories and deployment logs shared post transaction confirmation."
      },
      styles: { primaryColor: "#2563eb", secondaryColor: "#1e3a8a", layoutVariant: 3, headingStyle: 2 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "WEB DEVELOPMENT BILLING" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Developer: " }, { type: "text", text: "{{companyName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Phase: " }, { type: "text", text: "{{developmentPhase}} â€” {{featureDelivered}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Engineering Time" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Task" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Hours" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Rate" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Auth system & user roles" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "48" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$95.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$4,560.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Dashboard & template engine" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "72" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$95.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$6,840.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "CI/CD & production deployment" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "40" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$95.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$3,800.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Handover: " }, { type: "text", text: "Repository {{repositoryLink}} and deployment logs are shared on payment confirmation. Includes {{maintenancePlan}}." }] }
        ]
      }
    }
  },
  {
    id: "invoice-cleaning-service",
    slug: "invoice-cleaning-service",
    title: "Cleaning Service Invoice Template",
    description: "Clear cleaning and janitorial services invoice layout for commercial and residential cleaning.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Cleaning Service Invoice Template",
      fields: ["companyName", "clientName", "invoiceNumber", "invoiceDate", "cleaningType", "numberOfRooms", "serviceDate", "suppliesUsed", "serviceFee", "extraCharges", "subtotal", "tax", "taxAmount", "total", "amountDue"],
      layout: {
        header: "CLEANING SERVICE STATEMENT",
        footer: "Thank you for letting us clean your environment!"
      },
      styles: { primaryColor: "#0284c7", secondaryColor: "#0c4a6e", layoutVariant: 4, headingStyle: 2 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "CLEANING SERVICE STATEMENT" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Issued: {{invoiceDate}}   Service Date: {{serviceDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Provider: " }, { type: "text", text: "{{companyName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Service: " }, { type: "text", text: "{{cleaningType}} â€” {{numberOfRooms}} rooms" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Cleaning Breakdown" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Area / Task" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Rooms" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Office floors & workstations" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "6" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$420.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Restrooms deep sanitation" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "4" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$260.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Kitchen & break room" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$170.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Carpet steam cleaning (add-on)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "-" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{extraCharges}}" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Supplies Used: " }, { type: "text", text: "{{suppliesUsed}}. All products are non-toxic and pet-safe." }] }
        ]
      }
    }
  },
  {
    id: "invoice-photography",
    slug: "invoice-photography",
    title: "Photography Invoice Template",
    description: "Elegant billing template for professional photographers, studio shoots, and digital retouching.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Photography Invoice Template",
      fields: ["companyName", "clientName", "invoiceNumber", "invoiceDate", "eventName", "eventDate", "venue", "shootingHours", "numberOfPhotos", "albumIncluded", "subtotal", "tax", "taxAmount", "total", "amountDue"],
      layout: {
        header: "PHOTOGRAPHY INVOICE",
        footer: "High-resolution digital gallery links delivered upon payment."
      },
      styles: { primaryColor: "#d97706", secondaryColor: "#451a03", layoutVariant: 5, headingStyle: 2 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "PHOTOGRAPHY SERVICES BILLING" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Date: {{invoiceDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Photographer: " }, { type: "text", text: "{{companyName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Event: " }, { type: "text", text: "{{eventName}} on {{eventDate}} at {{venue}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Coverage & Deliverables" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Service" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Detail" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "On-site event coverage" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{shootingHours}} hrs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$2,000.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Editing & retouching" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{numberOfPhotos}} photos" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,000.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Hardcover album" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{albumIncluded}}" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$600.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Online gallery hosting (1 yr)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Included" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$200.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Package Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Delivery: " }, { type: "text", text: "High-resolution gallery links are released within 3 weeks of full payment. A 30% retainer secured the date." }] }
        ]
      }
    }
  },
  {
    id: "invoice-hvac-service",
    slug: "invoice-hvac-service",
    title: "HVAC Service Invoice Template",
    description: "HVAC repair, maintenance, and technical installations service invoice layout.",
    isPremium: true,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "HVAC Service Invoice Template",
      fields: ["companyName", "clientName", "invoiceNumber", "dueDate", "serviceType", "unitBrand", "unitModel", "serialNumber", "refrigerantUsed", "maintenanceNotes", "grandTotal", "amountDue", "warrantyInformation"],
      layout: {
        header: "HVAC SERVICE STATEMENT",
        footer: "Heating and cooling technicians certification guarantees apply."
      },
      styles: { primaryColor: "#dc2626", secondaryColor: "#450a0a", layoutVariant: 0, headingStyle: 0 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "HVAC TECHNICAL SERVICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Payment Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Technician Firm: " }, { type: "text", text: "{{companyName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Unit: " }, { type: "text", text: "{{unitBrand}} {{unitModel}} (S/N {{serialNumber}})" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Service Type: " }, { type: "text", text: "{{serviceType}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Parts & Labor" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Description" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Diagnostic & inspection call" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$120.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "R-410A refrigerant recharge" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2.5 lbs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$185.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "MERV-13 filter replacement" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$60.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Labor (coil clean, capacitor)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3 hrs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$270.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Work Notes: " }, { type: "text", text: "{{maintenanceNotes}}. Refrigerant charged: {{refrigerantUsed}}." }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Grand Total: " }, { type: "text", text: "{{grandTotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Warranty: " }, { type: "text", text: "{{warrantyInformation}}. Payment due on completion of service." }] }
        ]
      }
    }
  },
  {
    id: "invoice-plumbing",
    slug: "invoice-plumbing",
    title: "Plumbing Invoice Template",
    description: "Professional plumbing repair, pipe installations, and service technician billing format.",
    isPremium: true,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Plumbing Invoice Template",
      fields: ["companyName", "clientName", "invoiceNumber", "serviceDate", "dueDate", "problemDescription", "partsUsed", "partsCost", "laborCost", "subtotal", "tax", "total", "amountDue", "warrantyPeriod"],
      layout: {
        header: "PLUMBING SERVICE STATEMENT",
        footer: "Thank you for choosing our plumbing services! Net 30 terms."
      },
      styles: { primaryColor: "#0d9488", secondaryColor: "#115e59", layoutVariant: 1, headingStyle: 0 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "PLUMBING SERVICE INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Service Date: {{serviceDate}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Plumber: " }, { type: "text", text: "{{companyName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Problem: " }, { type: "text", text: "{{problemDescription}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Parts & Labor" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Item" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Camera line inspection" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$140.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Hydro-jetting main line" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$260.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Parts ({{partsUsed}})" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Set" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{partsCost}}" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Labor (pipe repair, $135/hr)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "4 hrs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$540.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Parts: " }, { type: "text", text: "{{partsCost}}    Service & Labor: {{laborCost}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Warranty: " }, { type: "text", text: "{{warrantyPeriod}}. Net 30 payment terms apply." }] }
        ]
      }
    }
  },
  {
    id: "invoice-timesheet",
    slug: "invoice-timesheet",
    title: "Timesheet Invoice Template",
    description: "Hour-by-hour timesheet billing invoice for contractors, virtual assistants, and staff billing by logged time.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Timesheet Invoice Template",
      fields: ["companyName", "clientName", "invoiceNumber", "billingPeriodStart", "billingPeriodEnd", "hourlyRate", "totalHours", "subtotal", "tax", "total", "amountDue"],
      layout: {
        header: "TIMESHEET BILLING INVOICE",
        footer: "Hours logged are verified by project management software."
      },
      styles: { primaryColor: "#8b5cf6", secondaryColor: "#4c1d95", layoutVariant: 2, headingStyle: 0 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "TIMESHEET BILLING INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Period: {{billingPeriodStart}} to {{billingPeriodEnd}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Provider: " }, { type: "text", text: "{{companyName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Rate: " }, { type: "text", text: "{{hourlyRate}}/hr — {{totalHours}} total hours logged" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Weekly Hours Log" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Period" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Task Summary" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Hours" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "June 1-3" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Inbox management & scheduling" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "24" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,080.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "June 4-5" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Market research & data analysis" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "16" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$720.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Note: " }, { type: "text", text: "See the attached timesheet for the daily hours. Payment due within 30 days." }] }
        ]
      }
    }
  },
  {
    id: "invoice-milestone",
    slug: "invoice-milestone",
    title: "Milestone Invoice Template",
    description: "Project-based milestone billing for software teams, agencies, and consultants billed per delivery phase.",
    isPremium: true,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Milestone Invoice Template",
      fields: ["companyName", "clientName", "invoiceNumber", "contractRef", "milestoneNumber", "milestoneName", "milestoneStatus", "subtotal", "tax", "total", "amountDue"],
      layout: {
        header: "MILESTONE RELEASE BILLING",
        footer: "Billed in accordance with signed Master Service Agreement schedules."
      },
      styles: { primaryColor: "#2563eb", secondaryColor: "#1e3a8a", layoutVariant: 3, headingStyle: 0 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "MILESTONE RELEASE INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Contract Ref: {{contractRef}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Agency: " }, { type: "text", text: "{{companyName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Milestone {{milestoneNumber}}: " }, { type: "text", text: "{{milestoneName}} — Status: {{milestoneStatus}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Milestone Schedule" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Phase" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Status" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "% of Contract" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "M1 — Discovery" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Paid" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "20%" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$4,000.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "M2 — Build (this invoice)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{milestoneStatus}}" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "40%" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$8,000.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "M3 — Launch" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Pending" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "40%" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$8,000.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "This Release (M2): " }, { type: "text", text: "$8,000.00" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Amount Due This Release: " }, { type: "text", text: "{{amountDue}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Terms: " }, { type: "text", text: "Released per the Master Service Agreement schedule. Milestone M3 invoices upon acceptance sign-off." }] }
        ]
      }
    }
  },
  {
    id: "invoice-receipt",
    slug: "invoice-receipt",
    title: "Receipt Template",
    description: "Official payment receipt template confirming a completed transaction with full paid balance and zero amount due.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Receipt Template",
      fields: ["companyName", "payerName", "receiptNumber", "paymentDate", "paymentMethod", "transactionId", "amountPaid"],
      layout: {
        header: "OFFICIAL PAYMENT RECEIPT",
        footer: "Thank you for your payment! Balance due: $0.00."
      },
      styles: { primaryColor: "#10b981", secondaryColor: "#065f46", layoutVariant: 4, headingStyle: 0 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "PAYMENT RECEIPT" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Receipt #: " }, { type: "text", text: "{{receiptNumber}}   Payment Date: {{paymentDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Issued By" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Merchant: " }, { type: "text", text: "{{companyName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Received From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Payer: " }, { type: "text", text: "{{payerName}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Transaction Summary" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Description" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Method" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Invoice INV-2026-001 settlement" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{paymentMethod}}" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{amountPaid}}" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Transaction ID: " }, { type: "text", text: "{{transactionId}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Amount Paid: " }, { type: "text", text: "{{amountPaid}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Balance Due: " }, { type: "text", text: "$0.00 â€” PAID IN FULL" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Note: " }, { type: "text", text: "This receipt confirms your payment has been received and processed. Please retain it for your records." }] }
        ]
      }
    }
  },
  {
    id: "invoice-rental",
    slug: "invoice-rental",
    title: "Rental Invoice Template",
    description: "Monthly rental billing statement for landlords and property managers to invoice tenants for rent and fees.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Rental Invoice Template",
      fields: ["landlordName", "tenantName", "propertyAddress", "unitNumber", "invoiceNumber", "rentalPeriod", "baseRent", "additionalFees", "amountDue"],
      layout: {
        header: "RENTAL PAYMENT STATEMENT",
        footer: "Late payments are subject to a 10% penalty after 5 days."
      },
      styles: { primaryColor: "#7c3aed", secondaryColor: "#4c1d95", layoutVariant: 5, headingStyle: 0 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "RENTAL STATEMENT" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Rental Period: {{rentalPeriod}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Landlord: " }, { type: "text", text: "{{landlordName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tenant: " }, { type: "text", text: "{{tenantName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Property: " }, { type: "text", text: "{{propertyAddress}}, Unit {{unitNumber}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Monthly Charges" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Charge" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Period" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Base rent" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{rentalPeriod}}" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{baseRent}}" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Parking space" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Monthly" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$120.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Water & trash" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Monthly" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$65.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Base Rent: " }, { type: "text", text: "{{baseRent}}    Additional Fees: {{additionalFees}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Amount Due: " }, { type: "text", text: "{{amountDue}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Terms: " }, { type: "text", text: "Rent is due on the 1st. A 10% late penalty applies after a 5-day grace period." }] }
        ]
      }
    }
  },
  {
    id: "invoice-estimate",
    slug: "invoice-estimate",
    title: "Estimate Template",
    description: "Professional cost estimate and quote template for contractors, designers, and service businesses before project start.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Estimate Template",
      fields: ["companyName", "clientName", "estimateNumber", "issueDate", "validUntil", "projectDescription", "estimatedTotal"],
      layout: {
        header: "COST ESTIMATE & QUOTE",
        footer: "Estimate pricing is valid for 30 days from date of issue."
      },
      styles: { primaryColor: "#0284c7", secondaryColor: "#0c4a6e", layoutVariant: 0, headingStyle: 1 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "COST ESTIMATE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Estimate #: " }, { type: "text", text: "{{estimateNumber}}   Issued: {{issueDate}}   Valid Until: {{validUntil}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Prepared By" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Company: " }, { type: "text", text: "{{companyName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Estimate For" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Scope: " }, { type: "text", text: "{{projectDescription}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Estimated Costs" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Line Item" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Est. Qty" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Est. Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Materials (allowance)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Lot" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$4,500.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Labor (estimated)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "180 hrs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$6,000.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Equipment & permits" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Lot" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,500.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Contingency (10%)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "-" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,200.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Estimated Total: " }, { type: "text", text: "{{estimatedTotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Please Note: " }, { type: "text", text: "This is an estimate, not a final invoice. Actual costs may vary with scope. Pricing valid until {{validUntil}}." }] }
        ]
      }
    }
  },
  {
    id: "invoice-purchase-order",
    slug: "invoice-purchase-order",
    title: "Purchase Order Template",
    description: "Commercial purchase order invoice for B2B goods ordering, supplier billing, and inventory procurement.",
    isPremium: true,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Purchase Order Template",
      fields: ["supplierName", "buyerName", "poNumber", "orderDate", "deliveryAddress", "paymentTerms", "goodsDescription", "totalCost"],
      layout: {
        header: "COMMERCIAL PURCHASE ORDER",
        footer: "Subject to standard B2B commercial terms and shipping conditions."
      },
      styles: { primaryColor: "#334155", secondaryColor: "#0f172a", layoutVariant: 1, headingStyle: 1 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "PURCHASE ORDER" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "PO #: " }, { type: "text", text: "{{poNumber}}   Order Date: {{orderDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Supplier" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Vendor: " }, { type: "text", text: "{{supplierName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Ship To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Buyer: " }, { type: "text", text: "{{buyerName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Delivery Address: " }, { type: "text", text: "{{deliveryAddress}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Ordered Goods" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Item" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Unit" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Total" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Server rack unit (42U)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "4" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$850.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$3,400.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Backup power supply (UPS)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "8" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$420.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$3,360.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Cat6 cabling bundle" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "20" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$45.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$900.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Goods Description: " }, { type: "text", text: "{{goodsDescription}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Commercial Total: " }, { type: "text", text: "{{totalCost}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Payment Terms: " }, { type: "text", text: "{{paymentTerms}}. Subject to standard B2B commercial and shipping conditions." }] }
        ]
      }
    }
  },
  {
    id: "invoice-hourly-rate",
    slug: "invoice-hourly-rate",
    title: "Hourly Rate Invoice Template",
    description: "Time-based invoice template for consultants, developers, and freelancers billing clients by the hour with logged hours and rates.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Hourly Rate Invoice Template",
      fields: ["companyName", "companyEmail", "clientName", "invoiceNumber", "invoiceDate", "dueDate", "hoursWorked", "hourlyRate", "subtotal", "total", "amountDue"],
      layout: {
        header: "HOURLY INVOICE",
        footer: "Payment due within 15 days of invoice date. Thank you for your business!"
      },
      styles: { primaryColor: "#2563eb", secondaryColor: "#1e3a8a", layoutVariant: 2, headingStyle: 1 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "HOURLY INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Date: {{invoiceDate}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Provider: " }, { type: "text", text: "{{companyName}} ({{companyEmail}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Billing Basis: " }, { type: "text", text: "{{hoursWorked}} hours at {{hourlyRate}} per hour" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Hours Worked" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Work Item" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Hours" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Rate" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Consultation & planning" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "10" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$85.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$850.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Implementation work" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "24" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$85.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$2,040.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Testing & revisions" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "8" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$85.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$680.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Amount Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Terms: " }, { type: "text", text: "Payment due within 15 days of the invoice date. Detailed time logs available on request." }] }
        ]
      }
    }
  },
  {
    id: "invoice-recurring-subscription",
    slug: "invoice-recurring-subscription",
    title: "Recurring Subscription Invoice Template",
    description: "Monthly recurring invoice template for SaaS, retainers, and subscription services with billing period and auto-renewal details.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Recurring Subscription Invoice Template",
      fields: ["companyName", "clientName", "invoiceNumber", "billingPeriod", "invoiceDate", "dueDate", "subtotal", "tax", "total", "amountDue"],
      layout: {
        header: "SUBSCRIPTION INVOICE",
        footer: "This is a recurring charge. Contact us to update your billing plan."
      },
      styles: { primaryColor: "#7c3aed", secondaryColor: "#4c1d95", layoutVariant: 3, headingStyle: 1 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "SUBSCRIPTION INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Billing Period: {{billingPeriod}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Provider: " }, { type: "text", text: "{{companyName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subscriber: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Issued: " }, { type: "text", text: "{{invoiceDate}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Subscription Charges" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Plan" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Seats" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Rate" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Pro Plan (monthly)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "10" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$29.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$290.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Priority support add-on" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$49.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$49.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Extra storage (100 GB)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$15.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$15.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Auto-Renewal: " }, { type: "text", text: "This subscription renews automatically each month. Update or cancel your plan anytime from your account dashboard." }] }
        ]
      }
    }
  },
  {
    id: "invoice-medical",
    slug: "invoice-medical",
    title: "Medical Practice Invoice Template",
    description: "Patient billing invoice template for clinics, therapists, and medical practices with service codes and insurance reference fields.",
    isPremium: true,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Medical Practice Invoice Template",
      fields: ["companyName", "patientName", "invoiceNumber", "invoiceDate", "serviceDescription", "insuranceRef", "amountDue"],
      layout: {
        header: "MEDICAL INVOICE",
        footer: "Please retain this invoice for insurance and tax records."
      },
      styles: { primaryColor: "#0d9488", secondaryColor: "#134e4a", layoutVariant: 4, headingStyle: 1 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "MEDICAL INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Date of Service: {{invoiceDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Provider" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Practice: " }, { type: "text", text: "{{companyName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Patient" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Name: " }, { type: "text", text: "{{patientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Insurance Ref: " }, { type: "text", text: "{{insuranceRef}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Services Rendered" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Service" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "CPT Code" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Charge" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Office visit â€” established patient" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "99214" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$180.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Lab panel â€” comprehensive metabolic" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "80053" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$95.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Insurance adjustment" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "ADJ" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "-$120.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Service Summary: " }, { type: "text", text: "{{serviceDescription}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Patient Balance Due: " }, { type: "text", text: "{{amountDue}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Note: " }, { type: "text", text: "Charges submitted to your insurer under reference {{insuranceRef}}. Please retain this invoice for insurance and tax records." }] }
        ]
      }
    }
  },
  {
    id: "invoice-catering",
    slug: "invoice-catering",
    title: "Catering Invoice Template",
    description: "Event catering invoice template for caterers billing weddings, corporate events, and parties by menu, guest count, and staffing.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Catering Invoice Template",
      fields: ["companyName", "companyEmail", "clientName", "clientEmail", "invoiceNumber", "invoiceDate", "eventDate", "venue", "guestCount", "menuPackage", "subtotal", "gratuity", "tax", "taxAmount", "total", "depositPaid", "amountDue", "paymentTerms"],
      layout: {
        header: "CATERING INVOICE",
        footer: "Thank you for letting us cater your event! Final headcount due 7 days prior."
      },
      styles: { primaryColor: "#c2410c", secondaryColor: "#431407", layoutVariant: 5, headingStyle: 1 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "CATERING INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Issued: {{invoiceDate}}   Event: {{eventDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Caterer: " }, { type: "text", text: "{{companyName}} ({{companyEmail}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}} ({{clientEmail}})" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Event: " }, { type: "text", text: "{{menuPackage}} for {{guestCount}} guests at {{venue}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Menu & Service" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Menu Item" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Guests" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Per Head" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Three-course plated dinner" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "120" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$48.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$5,760.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Passed hors d'oeuvres (6 pc)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "120" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$14.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,680.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Bar service & bartenders" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2 staff" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$350.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$700.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Rentals (linens, china, glassware)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1 set" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$900.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$900.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}    Gratuity (18%): {{gratuity}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Event Total: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Deposit paid: " }, { type: "text", text: "{{depositPaid}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Balance due: " }, { type: "text", text: "{{amountDue}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Terms: " }, { type: "text", text: "{{paymentTerms}}. The deposit shown above has already been received and deducted from the event total." }] }
        ]
      }
    }
  },
  {
    id: "invoice-landscaping",
    slug: "invoice-landscaping",
    title: "Landscaping Invoice Template",
    description: "Landscaping and lawn care invoice template for gardeners billing mowing, mulching, planting, and seasonal grounds maintenance.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Landscaping Invoice Template",
      fields: ["companyName", "companyEmail", "clientName", "propertyAddress", "invoiceNumber", "invoiceDate", "serviceDate", "subtotal", "tax", "total", "amountDue", "paymentTerms"],
      layout: {
        header: "LANDSCAPING INVOICE",
        footer: "Keeping your grounds green year-round. Payment due within 15 days."
      },
      styles: { primaryColor: "#16a34a", secondaryColor: "#14532d", layoutVariant: 0, headingStyle: 2 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "LANDSCAPING INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Issued: {{invoiceDate}}   Service Date: {{serviceDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Landscaper: " }, { type: "text", text: "{{companyName}} ({{companyEmail}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Property: " }, { type: "text", text: "{{propertyAddress}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Grounds Services" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Service" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty / Area" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Lawn mowing & edging" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "0.5 acre" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$140.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Mulch install (cedar, dyed brown)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "8 cu yd" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$560.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Hedge & shrub trimming" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "14 shrubs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$210.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Seasonal flower bed planting" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3 beds" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$385.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Terms: " }, { type: "text", text: "{{paymentTerms}}. Recurring weekly maintenance plans available at a 10% discount." }] }
        ]
      }
    }
  },
  {
    id: "invoice-tutoring",
    slug: "invoice-tutoring",
    title: "Tutoring Invoice Template",
    description: "Tutoring invoice template for private tutors and academic coaches billing sessions by subject, hours, and test-prep packages.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Tutoring Invoice Template",
      fields: ["companyName", "companyEmail", "clientName", "studentName", "invoiceNumber", "invoiceDate", "billingPeriodStart", "billingPeriodEnd", "hourlyRate", "totalHours", "subtotal", "total", "amountDue", "paymentTerms"],
      layout: {
        header: "TUTORING INVOICE",
        footer: "Investing in bright futures, one session at a time. Payment due on receipt."
      },
      styles: { primaryColor: "#7c3aed", secondaryColor: "#2e1065", layoutVariant: 1, headingStyle: 2 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "TUTORING INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Issued: {{invoiceDate}}   Period: {{billingPeriodStart}} to {{billingPeriodEnd}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tutor: " }, { type: "text", text: "{{companyName}} ({{companyEmail}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Parent / Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Student: " }, { type: "text", text: "{{studentName}} â€” {{totalHours}} hours at {{hourlyRate}}/hr" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Sessions by Subject" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Subject" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Sessions" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Hours" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "AP Calculus" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "4" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "6" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$390.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "SAT Math Prep" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "4.5" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$292.50" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Essay writing & review" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$195.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal (13.5 hrs): " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Terms: " }, { type: "text", text: "{{paymentTerms}}. Sessions cancelled with less than 24 hours notice are billed at half rate." }] }
        ]
      }
    }
  },
  {
    id: "invoice-legal-services",
    slug: "invoice-legal-services",
    title: "Legal Services Invoice Template",
    description: "Legal services invoice template for attorneys and law firms billing matters by billable hours, retainers, and court filing costs.",
    isPremium: true,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Legal Services Invoice Template",
      fields: ["companyName", "companyEmail", "clientName", "matterName", "matterNumber", "invoiceNumber", "invoiceDate", "dueDate", "hourlyRate", "retainerApplied", "subtotal", "total", "amountDue", "paymentTerms"],
      layout: {
        header: "LEGAL SERVICES INVOICE",
        footer: "This statement reflects legal services rendered. Trust account balances applied where noted."
      },
      styles: { primaryColor: "#1e40af", secondaryColor: "#172554", layoutVariant: 2, headingStyle: 2 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "LEGAL SERVICES INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Issued: {{invoiceDate}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Law Firm: " }, { type: "text", text: "{{companyName}} ({{companyEmail}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Matter: " }, { type: "text", text: "{{matterName}} (File {{matterNumber}}) billed at {{hourlyRate}}/hr" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Professional Services (Billable Hours)" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Date & Description" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Hours" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Client consultation & case review" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3.2" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,120.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Drafting motion & pleadings" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "5.5" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,925.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Court appearance & hearing" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2.0" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$700.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Court filing fees & disbursements" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "â€”" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$435.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal (10.7 hrs + costs): " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Less Retainer Applied: " }, { type: "text", text: "{{retainerApplied}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Balance Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Terms: " }, { type: "text", text: "{{paymentTerms}}. This invoice is privileged and confidential attorney work product." }] }
        ]
      }
    }
  },
  {
    id: "invoice-marketing-agency",
    slug: "invoice-marketing-agency",
    title: "Marketing Agency Invoice Template",
    description: "Marketing agency invoice template for billing retainers, ad spend, campaign management, and content deliverables to clients.",
    isPremium: true,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Marketing Agency Invoice Template",
      fields: ["companyName", "companyEmail", "clientName", "clientCompany", "invoiceNumber", "invoiceDate", "dueDate", "campaignName", "subtotal", "tax", "total", "amountDue", "paymentTerms"],
      layout: {
        header: "MARKETING INVOICE",
        footer: "Driving measurable growth. Ad spend is billed at cost with no markup."
      },
      styles: { primaryColor: "#db2777", secondaryColor: "#500724", layoutVariant: 3, headingStyle: 2 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "MARKETING INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Issued: {{invoiceDate}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Agency: " }, { type: "text", text: "{{companyName}} ({{companyEmail}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}, {{clientCompany}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Campaign: " }, { type: "text", text: "{{campaignName}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Services & Media" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Line Item" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Detail" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Monthly retainer & strategy" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1 month" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$3,500.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Paid media ad spend (Google + Meta)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "At cost" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$5,000.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Content production (4 blogs, 12 posts)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "16 pieces" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,800.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "SEO & analytics reporting" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Included" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$650.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Terms: " }, { type: "text", text: "{{paymentTerms}}. Monthly retainer invoices are issued on the 1st and support the full campaign calendar." }] }
        ]
      }
    }
  },
  {
    id: "invoice-electrician",
    slug: "invoice-electrician",
    title: "Electrician Invoice Template",
    description: "Electrician invoice template for licensed electrical contractors billing fixtures, wiring, panel upgrades, labor, and permits.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Electrician Invoice Template",
      fields: ["companyName", "licenseNumber", "clientName", "propertyAddress", "invoiceNumber", "serviceDate", "dueDate", "partsCost", "laborCost", "total", "amountDue", "warrantyPeriod"],
      layout: {
        header: "ELECTRICAL INVOICE",
        footer: "Licensed & insured. All work meets current NEC code. Payment due within 15 days."
      },
      styles: { primaryColor: "#ca8a04", secondaryColor: "#422006", layoutVariant: 4, headingStyle: 2 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "ELECTRICAL INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Service Date: {{serviceDate}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Electrician: " }, { type: "text", text: "{{companyName}} (License {{licenseNumber}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Job Site: " }, { type: "text", text: "{{propertyAddress}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Fixtures, Materials & Labor" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Item" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "200A panel upgrade" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,450.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Recessed LED fixtures installed" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "8" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$640.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "GFCI outlets & AFCI breakers" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "6" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$390.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Labor (2 electricians)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "10 hrs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$950.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Permit & inspection fee" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$185.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Parts: " }, { type: "text", text: "{{partsCost}}    Labor: {{laborCost}}    Permit & Fees: $185.00" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Warranty: " }, { type: "text", text: "{{warrantyPeriod}}. All installations passed final inspection and meet current code." }] }
        ]
      }
    }
  },
  {
    id: "invoice-interior-design",
    slug: "invoice-interior-design",
    title: "Interior Design Invoice Template",
    description: "Interior design invoice template for designers billing design fees, furnishings procurement, and project management to clients.",
    isPremium: true,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Interior Design Invoice Template",
      fields: ["companyName", "companyEmail", "clientName", "propertyAddress", "invoiceNumber", "invoiceDate", "dueDate", "projectName", "subtotal", "tax", "total", "amountDue", "paymentTerms"],
      layout: {
        header: "INTERIOR DESIGN INVOICE",
        footer: "Curating spaces you love. Furnishing orders placed on receipt of deposit."
      },
      styles: { primaryColor: "#0f766e", secondaryColor: "#042f2e", layoutVariant: 5, headingStyle: 2 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "INTERIOR DESIGN INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Issued: {{invoiceDate}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Design Studio: " }, { type: "text", text: "{{companyName}} ({{companyEmail}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Client: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Project: " }, { type: "text", text: "{{projectName}} at {{propertyAddress}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Design Services & Furnishings" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Item" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Detail" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Design concept & mood boards" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3 rooms" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$2,400.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3D renderings & space planning" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "6 views" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,600.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Furnishings & decor procurement" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "At trade cost" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$4,850.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Install day & styling" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1 day" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$900.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Terms: " }, { type: "text", text: "{{paymentTerms}}. A 50% design deposit is applied; furnishings ship after the balance clears." }] }
        ]
      }
    }
  },
  {
    id: "invoice-auto-repair",
    slug: "invoice-auto-repair",
    title: "Auto Repair Invoice Template",
    description: "Auto repair invoice template for mechanics and garages billing parts, labor hours, diagnostics, and shop fees per vehicle.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Auto Repair Invoice Template",
      fields: ["companyName", "clientName", "invoiceNumber", "serviceDate", "vehicleMakeModel", "vehicleVin", "odometer", "partsCost", "laborCost", "total", "amountDue", "warrantyPeriod"],
      layout: {
        header: "AUTO REPAIR INVOICE",
        footer: "All parts and labor guaranteed. Please retain this invoice for your warranty."
      },
      styles: { primaryColor: "#b91c1c", secondaryColor: "#450a0a", layoutVariant: 0, headingStyle: 0 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "AUTO REPAIR INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Service Date: {{serviceDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Shop: " }, { type: "text", text: "{{companyName}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Customer: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Vehicle: " }, { type: "text", text: "{{vehicleMakeModel}} â€” VIN {{vehicleVin}} â€” {{odometer}} mi" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Parts & Labor" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Service / Part" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty / Hrs" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Diagnostic scan & inspection" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$110.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Front brake pads & rotors" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1 set" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$340.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Synthetic oil & filter change" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$89.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Labor (brake job + service)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3.5 hrs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$420.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Parts: " }, { type: "text", text: "{{partsCost}}    Labor: {{laborCost}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Warranty: " }, { type: "text", text: "{{warrantyPeriod}}. Payment due on vehicle pickup; we accept card, cash, and financing." }] }
        ]
      }
    }
  },
  {
    id: "invoice-daycare",
    slug: "invoice-daycare",
    title: "Daycare Invoice Template",
    description: "Daycare and childcare invoice template for centers billing tuition, enrollment fees, meals, and extended care per child.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Daycare Invoice Template",
      fields: ["companyName", "companyEmail", "clientName", "childName", "invoiceNumber", "invoiceDate", "billingPeriodStart", "billingPeriodEnd", "dueDate", "subtotal", "total", "amountDue", "paymentTerms"],
      layout: {
        header: "CHILDCARE INVOICE",
        footer: "Where little ones grow and thrive. Tuition is billed monthly in advance."
      },
      styles: { primaryColor: "#e11d48", secondaryColor: "#4c0519", layoutVariant: 1, headingStyle: 0 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "CHILDCARE INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Issued: {{invoiceDate}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Center: " }, { type: "text", text: "{{companyName}} ({{companyEmail}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Parent / Guardian: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Child: " }, { type: "text", text: "{{childName}} â€” Billing period {{billingPeriodStart}} to {{billingPeriodEnd}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Tuition & Care Charges" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Charge" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Days / Detail" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Full-time tuition (Toddler room)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "20 days" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,200.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Meals & snacks program" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "20 days" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$160.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Extended care (after 5 PM)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "8 days" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$120.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Supplies & activity fee" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Monthly" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$45.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Terms: " }, { type: "text", text: "{{paymentTerms}}. A late fee of $25 applies after the 5th; sibling discounts are reflected above." }] }
        ]
      }
    }
  },
  {
    id: "invoice-ecommerce",
    slug: "invoice-ecommerce",
    title: "E-Commerce Order Invoice Template",
    description: "E-commerce order invoice template for online stores billing products, shipping, discounts, and sales tax per customer order.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "E-Commerce Order Invoice Template",
      fields: ["companyName", "companyEmail", "clientName", "shippingAddress", "orderNumber", "invoiceDate", "subtotal", "shippingCost", "discount", "taxAmount", "grandTotal", "amountDue", "paymentMethod"],
      layout: {
        header: "ORDER INVOICE",
        footer: "Thanks for shopping with us! Track your order in your account dashboard."
      },
      styles: { primaryColor: "#4338ca", secondaryColor: "#1e1b4b", layoutVariant: 2, headingStyle: 0 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "ORDER INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Order #: " }, { type: "text", text: "{{orderNumber}}   Date: {{invoiceDate}}   Payment: {{paymentMethod}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Sold By" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Store: " }, { type: "text", text: "{{companyName}} ({{companyEmail}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Ship To" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Customer: " }, { type: "text", text: "{{clientName}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Address: " }, { type: "text", text: "{{shippingAddress}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Order Summary" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Product / SKU" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Price" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Total" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Wireless Earbuds Pro (AUD-201)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$129.99" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$129.99" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Fast-Charge USB-C Cable (CBL-6FT)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$14.99" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$29.98" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Protective Case (CSE-BLK)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$24.99" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$24.99" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}    Shipping: {{shippingCost}}    Discount: {{discount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Sales Tax: " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Grand Total: " }, { type: "text", text: "{{grandTotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Returns: " }, { type: "text", text: "Free 30-day returns on unopened items. Contact support with your order number for help." }] }
        ]
      }
    }
  },
  {
    id: "invoice-gst",
    slug: "invoice-gst",
    title: "GST Invoice Format",
    description: "GST-compliant tax invoice for Indian freelancers and businesses, with GSTIN, place of supply, SAC code and a CGST/SGST/IGST tax split.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "GST Invoice Format",
      fields: ["companyName", "companyEmail", "gstin", "placeOfSupply", "sacCode", "clientName", "clientGstin", "invoiceNumber", "invoiceDate", "dueDate", "subtotal", "cgst", "sgst", "igst", "total", "amountInWords", "paymentMethod"],
      layout: {
        header: "TAX INVOICE",
        footer: "This is a computer-generated tax invoice."
      },
      styles: { primaryColor: "#0f766e", secondaryColor: "#134e4a", layoutVariant: 3, headingStyle: 0 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "TAX INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice No: " }, { type: "text", text: "{{invoiceNumber}}   Date: {{invoiceDate}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Supplier" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{companyName}} ({{companyEmail}})" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "GSTIN: " }, { type: "text", text: "{{gstin}}   Place of Supply: {{placeOfSupply}}   SAC: {{sacCode}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Recipient" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{clientName}}   GSTIN: {{clientGstin}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Services Supplied" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Description" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "SAC" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Taxable Value" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Web application development services" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "998314" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "40,000" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "UI/UX design retainer" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "998314" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "10,000" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Taxable Value: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "CGST @ 9%: " }, { type: "text", text: "{{cgst}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "SGST @ 9%: " }, { type: "text", text: "{{sgst}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "IGST (inter-state): " }, { type: "text", text: "{{igst}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Amount in words: " }, { type: "text", text: "{{amountInWords}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Payment: " }, { type: "text", text: "{{paymentMethod}}" }] },
          { type: "paragraph", content: [{ type: "text", text: "Whether tax is payable on reverse charge basis: No" }] }
        ]
      }
    }
  },
  {
    id: "invoice-proforma",
    slug: "invoice-proforma",
    title: "Proforma Invoice Format",
    description: "Proforma invoice issued before supply, stating the agreed price and terms so the buyer can raise a purchase order or arrange payment.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Proforma Invoice Format",
      fields: ["companyName", "companyEmail", "gstin", "clientName", "clientAddress", "proformaNumber", "proformaDate", "validUntil", "subtotal", "tax", "total", "paymentTerms", "deliveryTerms"],
      layout: {
        header: "PROFORMA INVOICE",
        footer: "This is not a tax invoice. No payment is due against this document."
      },
      styles: { primaryColor: "#7c3aed", secondaryColor: "#4c1d95", layoutVariant: 4, headingStyle: 0 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "PROFORMA INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Proforma No: " }, { type: "text", text: "{{proformaNumber}}   Date: {{proformaDate}}   Valid until: {{validUntil}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{companyName}} ({{companyEmail}})   GSTIN: {{gstin}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "To" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{clientName}}, {{clientAddress}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Proposed Supply" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Description" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Rate" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Annual software licence" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "5" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "4,000" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "20,000" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Onboarding and training" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "5,000" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "5,000" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "Applied on the final tax invoice" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Estimated Total: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Payment terms: " }, { type: "text", text: "{{paymentTerms}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Delivery: " }, { type: "text", text: "{{deliveryTerms}}" }] },
          { type: "paragraph", content: [{ type: "text", text: "A tax invoice will be issued on delivery of the goods or services described above." }] }
        ]
      }
    }
  },
  {
    id: "invoice-commercial-export",
    slug: "invoice-commercial-export",
    title: "Commercial Export Invoice Template",
    description: "International trade invoice with HS codes, Incoterms, country of origin, weights and currency for customs clearance.",
    isPremium: true,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Commercial Export Invoice",
      fields: ["companyName", "companyAddress", "companyEmail", "clientName", "clientAddress", "invoiceNumber", "invoiceDate", "hsCode", "incoterms", "countryOfOrigin", "countryOfDestination", "currencyCode", "grossWeight", "netWeight", "packageCount", "subtotal", "tax", "total", "amountDue", "paymentTerms"],
      layout: { header: "COMMERCIAL EXPORT INVOICE", footer: "Goods exported under zero-rated supply. Certified true and correct for customs purposes." },
      styles: { primaryColor: "#0e7490", secondaryColor: "#164e63", layoutVariant: 5, headingStyle: 0 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "COMMERCIAL INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Date: {{invoiceDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Exporter" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{companyName}}, {{companyAddress}} â€” {{companyEmail}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Consignee / Importer" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{clientName}}, {{clientAddress}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Terms: " }, { type: "text", text: "Incoterms {{incoterms}}   |   Origin: {{countryOfOrigin}}   |   Destination: {{countryOfDestination}}   |   Currency: {{currencyCode}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Goods Description" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Description" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "HS Code" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Cotton knitted t-shirts (assorted)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{hsCode}}" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1,200 pcs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$7,200.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Cotton woven shirts (formal)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "6205.20" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "600 pcs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$5,400.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Packages: " }, { type: "text", text: "{{packageCount}}   Gross Wt: {{grossWeight}}   Net Wt: {{netWeight}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "FOB Subtotal: " }, { type: "text", text: "{{subtotal}}   Export Duty ({{tax}}): {{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total ({{currencyCode}}): " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Payment: " }, { type: "text", text: "{{paymentTerms}}" }] }
        ]
      }
    }
  },
  {
    id: "invoice-credit-note",
    slug: "invoice-credit-note",
    title: "Credit Note / Refund Invoice Template",
    description: "Credit note that references the original invoice, itemizes the credited amount, tax adjustment and refund method.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Credit Note",
      fields: ["companyName", "companyAddress", "companyEmail", "clientName", "clientAddress", "creditNoteNumber", "invoiceDate", "originalInvoiceNumber", "originalInvoiceDate", "refundReason", "refundMethod", "subtotal", "tax", "total", "amountDue", "approvedBy"],
      layout: { header: "CREDIT NOTE", footer: "This credit note adjusts the referenced invoice. Retain for your records." },
      styles: { primaryColor: "#be123c", secondaryColor: "#4c0519", layoutVariant: 0, headingStyle: 1 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "CREDIT NOTE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Credit Note #: " }, { type: "text", text: "{{creditNoteNumber}}   Date: {{invoiceDate}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Against Invoice: " }, { type: "text", text: "{{originalInvoiceNumber}} dated {{originalInvoiceDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{companyName}}, {{companyAddress}} â€” {{companyEmail}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Credited To" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{clientName}}, {{clientAddress}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Reason: " }, { type: "text", text: "{{refundReason}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Credited Items" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Item" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Credit" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Returned goods â€” damaged in transit" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$180.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Overcharge correction" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$45.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Credit Subtotal: " }, { type: "text", text: "{{subtotal}}   Tax Adjustment ({{tax}}): {{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Credit: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Refund method: " }, { type: "text", text: "{{refundMethod}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Approved by: " }, { type: "text", text: "{{approvedBy}}" }] }
        ]
      }
    }
  },
  {
    id: "invoice-blank",
    slug: "invoice-blank",
    title: "Blank Invoice Template",
    description: "Clean blank invoice template with universal line-item rows, subtotal, tax and payment details ready to customize for any product or service.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Blank Invoice Template",
      fields: ["companyName", "companyAddress", "companyEmail", "clientName", "clientAddress", "invoiceNumber", "invoiceDate", "dueDate", "subtotal", "tax", "taxAmount", "total", "amountDue", "paymentMethod", "paymentTerms"],
      layout: {
        header: "INVOICE",
        footer: "Thank you for your business. Please include the invoice number with your payment."
      },
      styles: { primaryColor: "#1d4ed8", secondaryColor: "#1e3a8a", layoutVariant: 0, headingStyle: 0 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Issue Date: {{invoiceDate}}   Due Date: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{companyName}} — {{companyAddress}} ({{companyEmail}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{clientName}} — {{clientAddress}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Itemized Charges" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Description" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Unit Price" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Primary service or deliverable" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$250.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$250.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Additional work or product units" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$150.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$300.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Materials or reimbursable expenses" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$100.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$100.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Payment Instructions: " }, { type: "text", text: "{{paymentMethod}} — {{paymentTerms}}." }] }
        ]
      }
    }
  },
  {
    id: "invoice-self-employed",
    slug: "invoice-self-employed",
    title: "Self-Employed Invoice Template",
    description: "Clean self-employed invoice template for sole proprietors and solo professionals with business contact, tax details and payment terms.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Self-Employed Invoice Template",
      fields: ["companyName", "companyEmail", "clientName", "clientEmail", "invoiceNumber", "invoiceDate", "dueDate", "subtotal", "tax", "taxAmount", "total", "amountDue", "paymentTerms"],
      layout: {
        header: "SELF-EMPLOYED INVOICE",
        footer: "Payment due per terms above. Thank you for your business."
      },
      styles: { primaryColor: "#0f766e", secondaryColor: "#134e4a", layoutVariant: 1, headingStyle: 1 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "SELF-EMPLOYED INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Date: {{invoiceDate}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "From (Sole Proprietor)" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{companyName}} ({{companyEmail}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{clientName}} ({{clientEmail}})" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Services Summary" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Service" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Client advisory & strategy support" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$800.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Document review & preparation" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$400.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Project coordination" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$200.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Amount Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Terms: " }, { type: "text", text: "{{paymentTerms}}." }] }
        ]
      }
    }
  },
  {
    id: "invoice-handyman",
    slug: "invoice-handyman",
    title: "Handyman Invoice Template",
    description: "Home repair and handyman invoice template separating service-call fees, repair labor hours, hardware materials and workmanship terms.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Handyman Invoice Template",
      fields: ["companyName", "companyPhone", "clientName", "propertyAddress", "invoiceNumber", "serviceDate", "dueDate", "problemDescription", "partsUsed", "partsCost", "laborCost", "subtotal", "tax", "taxAmount", "total", "amountDue", "warrantyPeriod"],
      layout: {
        header: "HANDYMAN SERVICE INVOICE",
        footer: "Thank you for trusting us with your home repair. Payment due on terms shown."
      },
      styles: { primaryColor: "#b45309", secondaryColor: "#451a03", layoutVariant: 2, headingStyle: 0 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "HANDYMAN SERVICE INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Service Date: {{serviceDate}}   Due: {{dueDate}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Service Provider" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{companyName}} ({{companyPhone}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Customer & Property" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{clientName}} — {{propertyAddress}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Work Requested: " }, { type: "text", text: "{{problemDescription}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Labor & Hardware Breakdown" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Task or Material" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty / Hrs" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Service call & job-site assessment" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1 visit" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$75.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Drywall patch & trim repair ($85/hr)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3 hrs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$255.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Door hardware & seal install ($85/hr)" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2 hrs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$170.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Materials ({{partsUsed}})" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1 set" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "{{partsCost}}" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Parts: " }, { type: "text", text: "{{partsCost}}    Service & Labor: {{laborCost}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Workmanship Warranty: " }, { type: "text", text: "{{warrantyPeriod}}. Net 15 terms." }] }
        ]
      }
    }
  },
  {
    id: "invoice-independent-contractor",
    slug: "invoice-independent-contractor",
    title: "Independent Contractor Invoice Template",
    description: "1099-ready independent contractor invoice template detailing contract reference, billable hours, approved expenses and payment terms.",
    isPremium: false,
    categorySlug: "invoices",
    categoryName: "Invoices",
    content: {
      title: "Independent Contractor Invoice Template",
      fields: ["companyName", "companyAddress", "companyEmail", "clientName", "clientAddress", "invoiceNumber", "invoiceDate", "dueDate", "contractRef", "projectScope", "subtotal", "tax", "taxAmount", "total", "amountDue", "paymentMethod", "paymentTerms"],
      layout: {
        header: "INDEPENDENT CONTRACTOR INVOICE",
        footer: "Independent contractor services rendered under the referenced agreement."
      },
      styles: { primaryColor: "#1e40af", secondaryColor: "#172554", layoutVariant: 3, headingStyle: 1 },
      editorState: {
        type: "doc",
        content: [
          { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "INDEPENDENT CONTRACTOR INVOICE" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Invoice #: " }, { type: "text", text: "{{invoiceNumber}}   Issued: {{invoiceDate}}   Due: {{dueDate}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Agreement Reference: " }, { type: "text", text: "{{contractRef}}" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Contractor" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{companyName}}, {{companyAddress}} ({{companyEmail}})" }] },
          { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Bill To" }] },
          { type: "paragraph", content: [{ type: "text", text: "{{clientName}}, {{clientAddress}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Scope: " }, { type: "text", text: "{{projectScope}}" }] },
          { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Contracted Services & Expenses" }] },
          { type: "table", content: [
            { type: "tableRow", content: [
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Deliverable / Period" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Qty / Hrs" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Rate" }] }] },
              { type: "tableHeader", content: [{ type: "paragraph", content: [{ type: "text", text: "Amount" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Contracted consulting deliverables — Phase 1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "20 hrs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$95.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$1,900.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Site coordination & status reporting" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "10 hrs" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$95.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$950.00" }] }] }
            ] },
            { type: "tableRow", content: [
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "Approved project materials & travel" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$250.00" }] }] },
              { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "$250.00" }] }] }
            ] }
          ] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Subtotal: " }, { type: "text", text: "{{subtotal}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Tax ({{tax}}): " }, { type: "text", text: "{{taxAmount}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Total Due: " }, { type: "text", text: "{{total}}" }] },
          { type: "paragraph", content: [{ type: "text", marks: [{ type: "bold" }], text: "Payment: " }, { type: "text", text: "{{paymentMethod}} — {{paymentTerms}}." }] }
        ]
      }
    }
  }
];

