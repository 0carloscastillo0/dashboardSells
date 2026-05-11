# Executive Sales Analytics Dashboard

---

# 1. General Description

Frontend dashboard application for analyzing B2B SaaS sales and operational metrics from multiple datasets (`A`, `B`, `C`, `D`).

Main goals:
- provide fast executive insights
- identify sales bottlenecks
- highlight operational risks
- improve decision-making
- reduce cognitive overload

The dashboard should help Sales Managers understand business performance in under 5 minutes.

This project is not about displaying many charts. It is about helping executives understand business performance quickly and clearly.

---

# 2. Technologies Used

| Area | Technology |
|---|---|
| Framework | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Build Tool | Vite |
| UI Components | shadcn/ui |
| Charts | Recharts |
| State Management | Zustand |
| Icons | Lucide React |
| Animations | Framer Motion |

---

# 3. Dataset Context

The application consumes a local `metrics.json` file with four datasets sharing the same structure but different behaviors.

Dataset structure:
- `metadata`
- `days`

Metadata contains:
- metric labels
- descriptions
- units
- metric direction (`higher_is_better`, `lower_is_better`)

Daily data contains:
- date
- metric values

Business funnel:

```txt
Traffic
↓
Leads
↓
Qualified Leads
↓
Deals
↓
Won Deals
```

Important rules:
- support all datasets dynamically
- avoid hardcoded metric behavior
- handle nullable values safely
- prevent invalid calculations
- use metric direction for trends and colors

---

# 4. Folder Structure

```txt
src/
├── app/
├── assets/
├── components/
├── features/
├── hooks/
├── layouts/
├── pages/
├── services/
├── stores/
├── types/
├── utils/
├── constants/
└── styles/
```

Architecture principles:
- feature-driven architecture
- reusable components
- isolated business logic
- reusable chart components
- strong TypeScript typing
- metadata-driven rendering

---

# 5. Dashboard Structure

## Header
Contains:
- dashboard title
- dataset selector
- date range selector
- theme toggle

---

## Section 1 — Acquisition & Funnel

Question:
```txt
Are visitors converting into customers?
```

Metrics:
- traffic
- leads_created
- leads_qualified
- deals_created
- deals_won

Components:
- KPI cards
- funnel visualization
- trend chart

---

## Section 2 — Sales Performance

Question:
```txt
How effective is the sales team?
```

Metrics:
- deals_won
- deals_lost
- win_rate

Components:
- KPI cards
- won vs lost chart
- win rate trend chart

---

## Section 3 — Operational Efficiency

Question:
```txt
Is the sales process operating efficiently?
```

Metrics:
- avg_response_time_min
- avg_deal_cycle_days
- stale_deals

Components:
- KPI cards
- operational trends chart
- risk alert card

---

## Section 4 — Customer Support Health

Question:
```txt
Are customers experiencing problems?
```

Metrics:
- support_tickets_opened
- support_avg_resolution_hours

Components:
- KPI cards
- support trends chart

---

# 6. Visualization Rules

Core principles:
- prioritize clarity over complexity
- avoid visual clutter
- keep strong visual hierarchy
- minimize cognitive load
- prioritize readability
- use subtle animations only

Recommended charts:
- line charts → trends
- bar charts → comparisons
- funnel visualization → conversion flow
- area charts → operational metrics

Color rules:
- green → positive
- red → negative
- yellow → warning
- blue → neutral

Formatting examples:
- `1834` → `1.8k`
- `34.88` → `34.9 min`
- `5.15` → `5.2 h`

Other rules:
- desktop-first design
- simplified mobile support
- full dark mode support
- accessible contrast

---

# 7. Skill Usage

Installed AI skills:
- accessibility
- seo
- vite
- frontend-design
- tailwind-css-patterns
- react-best-practices
- composition-patterns
- typescript-advanced-types

Skill goals:
- improve architecture consistency
- improve accessibility
- improve reusable composition
- improve TypeScript quality
- improve UI consistency
- improve frontend scalability

AI-generated code should:
- follow SPEC rules
- use strong typing
- avoid unnecessary abstractions
- avoid oversized components
- separate UI from business logic
- prioritize reusable patterns
