# Workflow Documentation

## User Onboarding Flow

```
Register → Create Workspace → 14-day Trial starts
  → Connect WhatsApp (Settings → WhatsApp)
  → Import Contacts
  → Choose a Plan before trial ends
```

---

## WhatsApp Message Flow (Incoming)

```
Customer sends WhatsApp message
  → Meta webhook POST /api/webhooks/whatsapp
  → webhookController.receive()
    → Upsert Contact (by phone number)
    → Upsert / update Conversation
    → Save Message (direction: incoming)
    → Emit socket event to workspace agents
    → chatbotService.processIncoming()
      → Match active Flows by trigger/keyword
      → Execute flow steps (send reply, set tag, assign agent)
```

---

## WhatsApp Message Flow (Outgoing)

```
Agent types in Live Chat
  → POST /api/chat/conversations/:id/messages
  → chatController.sendMessage()
    → whatsappService.sendMessage() → Meta Graph API
    → Save Message (direction: outgoing)
    → Update Conversation lastMessage
    → Emit socket event (message:new)
```

---

## Campaign Flow

```
Create Campaign (draft)
  → Set audience, message, schedule time
  → Status: scheduled
  → campaignJob runs every minute
    → Finds campaigns with scheduledAt <= now and status: scheduled
    → campaignService.launch()
      → Fetches contacts by audience
      → Sends message to each contact via whatsappService
      → Updates stats (sent / failed)
      → Status → completed
```

---

## Flow / Chatbot Automation

```
Active Flow with trigger "Keyword: pricing"
  → Incoming message contains "pricing"
  → chatbotService.processIncoming() matches trigger
  → Executes steps in order:
      1. Send Message → "Here are our pricing plans..."
      2. Set Tag → "pricing-inquiry"
      3. Assign Agent → "Sales Team"
      4. End
```

---

## Lead Management Flow

```
Contact chats → Agent creates Lead from conversation
  → Lead status: new
  → automationService.onLeadCreated()
    → Auto-creates follow-up Task (due tomorrow)
  → Agent updates status: contacted → qualified → won/lost
  → automationService.onLeadStatusChanged()
    → Sends in-app notification on won/lost
  → Pipeline view shows leads in Kanban by status
```

---

## Subscription & Payment Flow

```
User clicks "Select Plan"
  → POST /api/subscriptions/order → Razorpay order created
  → Frontend opens Razorpay checkout
  → User pays
  → POST /api/subscriptions/verify
    → Verify Razorpay signature
    → subscriptionService.activate()
      → Subscription status → active
      → Payment record saved
      → Workspace plan updated
  → Razorpay also fires webhook → /api/payments/webhook
    → paymentWebhook handler updates Payment status
```

---

## Multi-Tenancy

- Every MongoDB document stores a `workspace` ObjectId.
- `tenantMiddleware.requireWorkspace` verifies the JWT's `workspaceId` and that the user has an active Membership for it.
- All queries filter by `workspace: req.workspaceId` — no cross-tenant data leaks.

---

## Cron Jobs Schedule

| Job | Schedule | Purpose |
|---|---|---|
| campaignJob | Every minute | Launch scheduled campaigns |
| followupJob | Every hour | Notify on overdue tasks |
| subscriptionJob | Daily at midnight | Expire lapsed subscriptions |
| reportJob | Daily at 1 AM | Aggregate daily usage per workspace |

---

## Socket Events

| Event | Direction | Description |
|---|---|---|
| `message:new` | Server → Client | New incoming or outgoing message |
| `notification` | Server → Client | In-app workspace notification |
| `typing:start` | Client → Server → Client | Agent is typing |
| `typing:stop` | Client → Server → Client | Agent stopped typing |
| `conversation:view` | Client → Server | Join conversation room |
| `conversation:leave` | Client → Server | Leave conversation room |
