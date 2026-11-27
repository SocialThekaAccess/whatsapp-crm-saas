# Database Schema

## Overview
MongoDB is used as the primary database. All collections are scoped to a **Workspace** to enforce multi-tenancy.

---

## Collections

### User
| Field | Type | Notes |
|---|---|---|
| name | String | required |
| email | String | unique, lowercase |
| password | String | bcrypt hashed |
| role | String | `user` \| `admin` |
| avatar | String | URL |
| isEmailVerified | Boolean | default false |
| passwordResetToken | String | hashed sha256 |
| passwordResetExpires | Date | |

---

### Workspace
| Field | Type | Notes |
|---|---|---|
| name | String | required |
| owner | ObjectId → User | |
| slug | String | unique |
| timezone | String | default `Asia/Kolkata` |
| whatsapp.phoneNumberId | String | |
| whatsapp.accessToken | String | |
| whatsapp.webhookVerifyToken | String | |
| whatsapp.businessAccountId | String | |
| whatsapp.isConnected | Boolean | |
| plan | ObjectId → Plan | |
| isActive | Boolean | |

---

### Membership
| Field | Type | Notes |
|---|---|---|
| workspace | ObjectId → Workspace | |
| user | ObjectId → User | |
| role | String | `owner` \| `manager` \| `agent` |
| invitedBy | ObjectId → User | |
| status | String | `active` \| `invited` \| `suspended` |

**Index:** `{ workspace, user }` unique

---

### Contact
| Field | Type | Notes |
|---|---|---|
| workspace | ObjectId → Workspace | |
| name | String | required |
| phone | String | required |
| email | String | |
| tags | [String] | |
| customFields | Map | key-value |
| notes | String | |
| isBlocked | Boolean | |
| source | String | manual / WhatsApp / import |

**Index:** `{ workspace, phone }` unique

---

### Conversation
| Field | Type | Notes |
|---|---|---|
| workspace | ObjectId → Workspace | |
| contact | ObjectId → Contact | |
| assignedTo | ObjectId → User | nullable |
| status | String | `open` \| `resolved` \| `pending` |
| lastMessage | String | |
| lastMessageAt | Date | |
| unreadCount | Number | |
| tags | [String] | |
| isGroup | Boolean | |

---

### Message
| Field | Type | Notes |
|---|---|---|
| workspace | ObjectId → Workspace | |
| conversation | ObjectId → Conversation | |
| contact | ObjectId → Contact | |
| sender | ObjectId → User | null for incoming |
| direction | String | `incoming` \| `outgoing` |
| type | String | text / image / video / audio / document / template |
| body | String | |
| mediaUrl | String | |
| status | String | `sent` \| `delivered` \| `read` \| `failed` |
| waMessageId | String | WhatsApp message ID |
| timestamp | Date | |

---

### Lead
| Field | Type | Notes |
|---|---|---|
| workspace | ObjectId → Workspace | |
| contact | ObjectId → Contact | nullable |
| name | String | required |
| phone | String | |
| email | String | |
| source | String | |
| status | String | `new` \| `contacted` \| `qualified` \| `won` \| `lost` |
| value | Number | deal value in ₹ |
| notes | String | |
| assignedTo | ObjectId → User | |
| pipeline | String | default `default` |
| closedAt | Date | |

---

### Campaign
| Field | Type | Notes |
|---|---|---|
| workspace | ObjectId → Workspace | |
| name | String | required |
| message | String | required |
| audience | String | `all` \| `leads` \| `customers` \| `custom` |
| contactIds | [ObjectId → Contact] | for custom audience |
| status | String | `draft` \| `scheduled` \| `running` \| `completed` \| `failed` \| `paused` |
| scheduledAt | Date | |
| stats.total | Number | |
| stats.sent | Number | |
| stats.delivered | Number | |
| stats.read | Number | |
| stats.failed | Number | |

---

### Flow
| Field | Type | Notes |
|---|---|---|
| workspace | ObjectId → Workspace | |
| name | String | required |
| trigger | String | e.g. `New Contact`, `Keyword: pricing` |
| steps | [Step] | ordered array |
| status | String | `active` \| `inactive` |

**Step sub-document:** `{ id, type, content, options }`
Types: `Send Message` \| `Ask Question` \| `Set Tag` \| `Assign Agent` \| `Condition` \| `End`

---

### Task
| Field | Type | Notes |
|---|---|---|
| workspace | ObjectId → Workspace | |
| title | String | required |
| description | String | |
| dueDate | Date | |
| priority | String | `low` \| `medium` \| `high` |
| status | String | `pending` \| `in_progress` \| `done` |
| assignedTo | ObjectId → User | |
| lead | ObjectId → Lead | |
| contact | ObjectId → Contact | |

---

### Plan
| Field | Type | Notes |
|---|---|---|
| name | String | unique |
| price | Number | monthly in ₹ |
| billingCycle | String | `monthly` \| `yearly` |
| limits.users | Number | 0 = unlimited |
| limits.messages | Number | 0 = unlimited |
| limits.contacts | Number | 0 = unlimited |
| limits.campaigns | Number | 0 = unlimited |
| limits.flows | Number | 0 = unlimited |
| features | [String] | display list |
| isActive | Boolean | |
| razorpayPlanId | String | |

---

### Subscription
| Field | Type | Notes |
|---|---|---|
| workspace | ObjectId → Workspace | unique |
| plan | ObjectId → Plan | |
| status | String | `trial` \| `active` \| `past_due` \| `cancelled` \| `expired` |
| trialEndsAt | Date | |
| currentPeriodStart | Date | |
| currentPeriodEnd | Date | |
| cancelledAt | Date | |
| razorpaySubscriptionId | String | |

---

### Payment
| Field | Type | Notes |
|---|---|---|
| workspace | ObjectId → Workspace | |
| subscription | ObjectId → Subscription | |
| plan | ObjectId → Plan | |
| amount | Number | in paise |
| currency | String | default INR |
| status | String | `created` \| `success` \| `failed` \| `refunded` |
| gateway | String | razorpay |
| gatewayOrderId | String | |
| gatewayPaymentId | String | |
| paidAt | Date | |

---

### Usage
| Field | Type | Notes |
|---|---|---|
| workspace | ObjectId → Workspace | |
| period | String | format `YYYY-MM` |
| messages | Number | outgoing count |
| campaigns | Number | campaigns run |
| contacts | Number | contacts added |
| flows | Number | flow executions |

**Index:** `{ workspace, period }` unique
