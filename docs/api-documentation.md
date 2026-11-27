# API Documentation

**Base URL:** `http://localhost:5000/api`  
**Auth:** Bearer token in `Authorization` header  
**Format:** All responses are JSON `{ success: true, ...data }` or `{ success: false, message: "..." }`

---

## Auth

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/auth/register` | ❌ | Register user + create workspace |
| POST | `/auth/login` | ❌ | Login and get token |
| POST | `/auth/forgot-password` | ❌ | Send reset email |
| POST | `/auth/reset-password` | ❌ | Reset password with token |
| GET | `/auth/profile` | ✅ | Get current user |
| PUT | `/auth/profile` | ✅ | Update name/phone |
| PUT | `/auth/change-password` | ✅ | Change password |

---

## Workspace

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/workspaces/current` | ✅ | Get current workspace |
| PUT | `/workspaces/current` | ✅ | Update name/timezone |
| PUT | `/workspaces/current/whatsapp` | ✅ | Save WhatsApp config |
| GET | `/workspaces/current/members` | ✅ | List team members |
| POST | `/workspaces/current/members` | ✅ | Invite member |
| DELETE | `/workspaces/current/members/:userId` | ✅ | Remove member |

---

## Dashboard

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/dashboard/stats` | ✅ | Contacts, messages, leads, campaigns counts |
| GET | `/dashboard/recent-activity` | ✅ | Latest conversations |
| GET | `/dashboard/chart` | ✅ | Messages per day (last 7 days) |

---

## Chat

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/chat/conversations` | ✅ | List conversations (paginated) |
| GET | `/chat/conversations/:id/messages` | ✅ | Get messages for a conversation |
| POST | `/chat/conversations/:id/messages` | ✅ | Send a message |
| PUT | `/chat/conversations/:id/assign` | ✅ | Assign to agent |
| PUT | `/chat/conversations/:id/status` | ✅ | Update status (open/resolved) |

---

## Contacts

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/contacts` | ✅ | List contacts (search, tag, paginate) |
| POST | `/contacts` | ✅ | Create contact |
| POST | `/contacts/import` | ✅ | Bulk import contacts |
| GET | `/contacts/:id` | ✅ | Get contact by ID |
| PUT | `/contacts/:id` | ✅ | Update contact |
| DELETE | `/contacts/:id` | ✅ | Delete contact |

---

## CRM

### Leads
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/crm/leads` | ✅ | List leads (filter by status/agent) |
| POST | `/crm/leads` | ✅ | Create lead |
| GET | `/crm/leads/:id` | ✅ | Get lead by ID |
| PUT | `/crm/leads/:id` | ✅ | Update lead |
| DELETE | `/crm/leads/:id` | ✅ | Delete lead |

### Tasks
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/crm/tasks` | ✅ | List tasks |
| POST | `/crm/tasks` | ✅ | Create task |
| PUT | `/crm/tasks/:id` | ✅ | Update task |

---

## Campaigns

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/campaigns` | ✅ | List campaigns |
| POST | `/campaigns` | ✅ | Create campaign |
| GET | `/campaigns/:id` | ✅ | Get campaign details |
| PUT | `/campaigns/:id` | ✅ | Update campaign |
| DELETE | `/campaigns/:id` | ✅ | Delete campaign |
| POST | `/campaigns/:id/launch` | ✅ | Launch campaign |
| POST | `/campaigns/:id/pause` | ✅ | Pause running campaign |

---

## Flows

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/flows` | ✅ | List flows |
| POST | `/flows` | ✅ | Create flow |
| GET | `/flows/:id` | ✅ | Get flow by ID |
| PUT | `/flows/:id` | ✅ | Update flow |
| DELETE | `/flows/:id` | ✅ | Delete flow |
| POST | `/flows/:id/toggle` | ✅ | Toggle active/inactive |

---

## Reports

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/reports/summary` | ✅ | Messages, campaigns, leads, contacts totals |
| GET | `/reports/chart` | ✅ | Message chart data (`?days=7`) |

---

## Subscriptions

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/subscriptions/plans` | ✅ | List available plans |
| GET | `/subscriptions/current` | ✅ | Get current subscription |
| POST | `/subscriptions/order` | ✅ | Create Razorpay order |
| POST | `/subscriptions/verify` | ✅ | Verify payment and activate |
| POST | `/subscriptions/cancel` | ✅ | Cancel subscription |
| GET | `/subscriptions/invoices` | ✅ | Billing history |

---

## Payments (Webhooks)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/payments/webhook` | Razorpay sig | Razorpay payment webhook |

---

## WhatsApp Webhook

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/webhooks/whatsapp` | WA token | Webhook verification |
| POST | `/webhooks/whatsapp` | WA sig | Incoming messages |

---

## Admin

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/admin/dashboard` | ✅ Admin | Stats overview |
| GET | `/admin/users` | ✅ Admin | List all users |
| PATCH | `/admin/users/:id/toggle-status` | ✅ Admin | Suspend/activate user |
| GET | `/admin/plans` | ✅ Admin | List all plans |
| POST | `/admin/plans` | ✅ Admin | Create plan |
| PUT | `/admin/plans/:id` | ✅ Admin | Update plan |
| GET | `/admin/subscriptions` | ✅ Admin | All subscriptions |
| GET | `/admin/payments` | ✅ Admin | All payments |
| GET | `/admin/revenue` | ✅ Admin | Monthly revenue aggregation |
