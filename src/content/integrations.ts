export interface Integration {
  id: string;
  name: string;
  category: "automation" | "data" | "email" | "auth" | "payments";
  categoryLabel: string;
  description: string;
  highlight: string;
  brandColor: string;
  tags: string[];
  latency: string;
  samplePayload: Record<string, unknown>;
  recipeUsage: string;
}

export interface WorkflowRecipe {
  id: string;
  title: string;
  description: string;
  steps: Array<{
    app: string;
    action: string;
    badge: string;
  }>;
  throughput: string;
  reliability: string;
}

export const integrationsData: Integration[] = [
  {
    id: "sanity",
    name: "Sanity CMS",
    category: "data",
    categoryLabel: "Headless CMS",
    description:
      "Custom editorial schemas, Portable Text, and GROQ queries powering dynamic React and multi-page content workflows.",
    highlight: "Structured content tailored to how your team actually publishes.",
    brandColor: "#F03E2F",
    tags: ["GROQ", "Custom Schemas", "Portable Text", "Webhooks"],
    latency: "Edge CDN",
    samplePayload: {},
    recipeUsage: "Powers structured case studies, blogs, and dynamic pages.",
  },
  {
    id: "zapier",
    name: "Zapier",
    category: "automation",
    categoryLabel: "Automation",
    description:
      "Connecting website forms to CRMs, Slack channels, and spreadsheets so inbound leads never get stuck in an inbox.",
    highlight: "Reliable lead routing from form submission to team notification.",
    brandColor: "#FF4F00",
    tags: ["Webhooks", "Lead Routing", "Notifications"],
    latency: "Real-time",
    samplePayload: {},
    recipeUsage: "Routes enquiries cleanly into internal tools.",
  },
  {
    id: "airtable",
    name: "Airtable",
    category: "data",
    categoryLabel: "Database & Ops",
    description:
      "Relational tables synced with Webflow CMS collections for directories, editorial calendars, and structured listings.",
    highlight: "Familiar spreadsheet-style editing synced to live pages.",
    brandColor: "#FCB400",
    tags: ["Relational Schema", "CMS Sync", "REST API"],
    latency: "Two-way",
    samplePayload: {},
    recipeUsage: "Acts as a clean backend for directory and listing sites.",
  },
  {
    id: "mailchimp",
    name: "Mailchimp",
    category: "email",
    categoryLabel: "Email & Newsletters",
    description:
      "Tagged audience signups, welcome sequences, and newsletter embeds wired cleanly into native site forms.",
    highlight: "Smooth list segmentation without heavy third-party popups.",
    brandColor: "#FFE01B",
    tags: ["Segments", "Autoresponders", "Forms"],
    latency: "Async",
    samplePayload: {},
    recipeUsage: "Captures newsletter signups and triggers welcome emails.",
  },
  {
    id: "memberstack",
    name: "Memberstack",
    category: "auth",
    categoryLabel: "Member Portals",
    description:
      "Client logins, gated resource libraries, and tiered access layered directly onto Webflow pages.",
    highlight: "Custom-styled auth flows without jarring external redirects.",
    brandColor: "#2563EB",
    tags: ["Client Auth", "Gated Content", "User Profiles"],
    latency: "Native",
    samplePayload: {},
    recipeUsage: "Controls access to private client libraries and portals.",
  },
  {
    id: "make",
    name: "Make",
    category: "automation",
    categoryLabel: "Workflow Scenarios",
    description:
      "Multi-step API scenarios for transforming JSON feeds, sanitizing rich text, and syncing external content into CMS.",
    highlight: "Handles branching logic where simple zaps fall short.",
    brandColor: "#6D28D9",
    tags: ["API Routing", "JSON Parsing", "Scheduling"],
    latency: "Scenario",
    samplePayload: {},
    recipeUsage: "Transforms external data before publishing to CMS.",
  },
  {
    id: "hubspot",
    name: "HubSpot",
    category: "data",
    categoryLabel: "Inbound CRM",
    description:
      "Clean contact syncing, UTM attribution capture, and deal pipeline triggers loaded asynchronously.",
    highlight: "Full funnel tracking without slowing down page load.",
    brandColor: "#FF7A59",
    tags: ["Lifecycle Stages", "Deals", "UTM Capture"],
    latency: "Async",
    samplePayload: {},
    recipeUsage: "Logs qualified leads and campaign source data.",
  },
  {
    id: "stripe",
    name: "Stripe",
    category: "payments",
    categoryLabel: "Payments & Billing",
    description:
      "Hosted checkout sessions, customer billing portals, and webhook listeners for digital products or retainers.",
    highlight: "Clean payment flows connected directly to your site.",
    brandColor: "#635BFF",
    tags: ["Checkout", "Customer Portal", "Webhooks"],
    latency: "Signed",
    samplePayload: {},
    recipeUsage: "Handles deposits, subscriptions, and invoices.",
  },
  {
    id: "finsweet",
    name: "Finsweet Attributes",
    category: "data",
    categoryLabel: "Client-Side CMS",
    description:
      "Multi-category CMS filtering, instant search, nested collection lists, and seamless pagination inside Webflow.",
    highlight: "Smooth filtering across large catalogs with zero page reloads.",
    brandColor: "#00E599",
    tags: ["CMS Filter", "Live Search", "Pagination"],
    latency: "Browser",
    samplePayload: {},
    recipeUsage: "Powers instant filtering on blogs and case-study libraries.",
  },
];

export const workflowRecipes: WorkflowRecipe[] = [
  {
    id: "recipe-lead-routing",
    title: "Lead Intake & CRM Dispatch Pipeline",
    description:
      "When a prospect submits an enquiry on Webflow, the payload validates asynchronously, creates an Airtable record, provisions a HubSpot deal, and registers the contact in Mailchimp.",
    steps: [
      {
        app: "Webflow Form",
        action: "Submit Event Triggered",
        badge: "STEP 01",
      },
      {
        app: "Zapier Webhook",
        action: "Validation & Deduplication",
        badge: "STEP 02",
      },
      {
        app: "Airtable Base",
        action: "Record Created & Tagged",
        badge: "STEP 03",
      },
      {
        app: "Mailchimp & Slack",
        action: "Autoresponder & Team Ping",
        badge: "STEP 04",
      },
    ],
    throughput: "100% Reliable Delivery",
    reliability: "99.98% Uptime",
  },
  {
    id: "recipe-member-paywall",
    title: "Gated Member Portal & Paywall Flow",
    description:
      "Seamless user authentication allowing paying clients or community members to unlock dynamic Webflow CMS collections while synchronizing subscription status via Stripe.",
    steps: [
      {
        app: "Webflow CMS",
        action: "Private Collection Template",
        badge: "STEP 01",
      },
      {
        app: "Memberstack",
        action: "Client Auth & Cookie Validation",
        badge: "STEP 02",
      },
      {
        app: "Stripe Billing",
        action: "Subscription State Sync",
        badge: "STEP 03",
      },
      {
        app: "Dynamic Portal",
        action: "Content Rendered (< 150ms)",
        badge: "STEP 04",
      },
    ],
    throughput: "< 150ms Auth Latency",
    reliability: "Bank-Grade SSL/TLS",
  },
  {
    id: "recipe-cms-sync",
    title: "Automated Headless Content Sync",
    description:
      "Client marketing team drafts content in Airtable or Sanity CMS. Make scenario executes sanitization, optimizes image assets, and publishes live Webflow CMS items automatically.",
    steps: [
      {
        app: "Airtable / Sanity",
        action: 'Editorial Draft Marked "Ready"',
        badge: "STEP 01",
      },
      {
        app: "Make Scenario",
        action: "Asset Optimization & HTML Parsing",
        badge: "STEP 02",
      },
      {
        app: "Webflow API",
        action: "Item Published to Live Domain",
        badge: "STEP 03",
      },
      {
        app: "Algolia / Finsweet",
        action: "Search Index Refreshed",
        badge: "STEP 04",
      },
    ],
    throughput: "Zero Manual Work",
    reliability: "Atomic Sync Guarantee",
  },
  {
    id: "recipe-ecom-fulfillment",
    title: "Checkout & Transactional Automation",
    description:
      "Customers complete checkout via Stripe. Webhook fires instantly to generate invoices, update customer access privileges, and notify the operations team.",
    steps: [
      {
        app: "Webflow Store",
        action: "Bespoke Cart & Checkout Trigger",
        badge: "STEP 01",
      },
      {
        app: "Stripe Webhook",
        action: "Cryptographic Signature Verified",
        badge: "STEP 02",
      },
      {
        app: "Airtable Invoices",
        action: "Invoice & Accounting Logged",
        badge: "STEP 03",
      },
      {
        app: "Customer Portal",
        action: "Instant Dashboard Provisioning",
        badge: "STEP 04",
      },
    ],
    throughput: "Instant Confirmation",
    reliability: "Signed Webhooks",
  },
];
