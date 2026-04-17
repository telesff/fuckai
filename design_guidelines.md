# Design Guidelines: Telegram Partner Program Agency Bot

## Design Approach

**Platform-Constrained Design System**
This is a Telegram Bot interface, requiring adaptation of visual design principles within Telegram's native constraints. The design draws inspiration from premium financial platforms (Stripe, Wise) combined with agency-grade professionalism found in Linear and Notion.

**Core Design Principles**
- **Trust-First Visual Hierarchy**: Every interaction must reinforce credibility and professional authority
- **Scannable Information Density**: Data-rich displays optimized for mobile viewing
- **Progressive Disclosure**: Complex information revealed systematically to prevent cognitive overload
- **Action-Oriented Design**: Clear visual pathways to high-value actions (referrals, earnings, withdrawals)

---

## Typography System

### Message Hierarchy (Telegram Markdown)

**Level 1 - Section Titles**
```
**BOLD ALL CAPS** for primary headings
Example: **DASHBOARD OVERVIEW**
```

**Level 2 - Subsections**
```
**Bold Title Case** for secondary headings
Example: **Today's Performance**
```

**Level 3 - Labels**
```
**Bold Sentence case** for data labels
Example: **Total Commission:** $1,234.56
```

**Level 4 - Body Text**
```
Regular text for descriptions, explanations
Keep sentences short (under 20 words)
```

**Level 5 - Metadata**
```
_Italic_ for timestamps, hints, helper text
Example: _Last updated: 2 hours ago_
```

**Technical/Interactive Elements**
```
`Monospace` for: referral links, access keys, IDs, amounts
Example: `https://t.me/yourbot?ref=ABC123`
```

**Critical Information**
```
> Quote blocks for: warnings, processing states, conditions
Example: > ⏳ Your request is being reviewed by our team
```

**Sensitive Data**
```
||Spoiler|| for: access keys, private links
Example: ||ABC-DEF-123-456||
```

---

## Layout System & Spacing

### Vertical Rhythm
- **Message Blocks**: Single blank line between sections
- **Data Groups**: No spacing between related label-value pairs
- **Action Areas**: Double line break before button clusters

### Message Structure Template
```
**[EMOJI] SECTION TITLE**

[Single blank line]

**Label 1:** Value
**Label 2:** Value
**Label 3:** Value

[Single blank line]

_Helper text or timestamp_

[Double blank line]

[Buttons]
```

### Information Density Rules
- **Dashboard/Stats**: 3-5 key metrics maximum per message
- **Details Pages**: 5-7 data points including description
- **Forms**: Single question per message (state-based)
- **Lists**: Maximum 8 items before pagination

---

## Button Architecture

### Primary Actions (Row 1)
- Maximum 2 buttons per row
- Use for primary CTA and critical secondary action
- Examples: "💼 Dashboard" | "📊 View Stats"

### Secondary Navigation (Rows 2-3)
- 2-3 buttons per row
- Group related functions
- Examples: "👤 Account" | "👥 Referrals" | "💰 Commission"

### Tertiary Actions (Row 4)
- Support, settings, back navigation
- Examples: "💬 Support" | "⚙️ Settings" | "⬅️ Back"

### Button Labeling Convention
```
[EMOJI] [VERB/NOUN]
Examples:
✅ Approve Request
❌ Decline Request
📝 Start Program
💳 Request Withdrawal
🔑 Generate Key
```

### Button Organization Patterns

**Dashboard Layout:**
```
Row 1: [📊 Dashboard] [💼 Refer Program]
Row 2: [👤 Account] [👥 Referrals] [💰 Commission]
Row 3: [💳 Withdrawal] [🌐 Platforms] [💬 Support]
```

**Admin Panel Layout:**
```
Row 1: [📊 Global Stats] [👥 All Users]
Row 2: [📋 Requests] [🌐 Platforms] [🔑 Access Keys]
Row 3: [🚫 Ban Users] [📢 Broadcast] [📜 Logs]
```

---

## Component Design Patterns

### Stats Display (Motivational)
```
**📊 TODAY'S PERFORMANCE**

**Registrations:** 12 new sign-ups
**Earnings:** $145.50
**Lifetime:** $8,234.00

_Keep up the excellent work! 🚀_
```

### Platform Card (Sales-Focused)
```
**🏦 EXNESS FOREX**

**First Deposit Bonus:** $50 per client
**Trading Commission:** 0.5% ongoing
**Minimum Deposit:** $10
**Coverage:** Global (190+ countries)

> 💡 High conversion rate platform
> ⚡ Instant approval in most regions

_Status: Account created ✅_

[📝 Start Program] [ℹ️ More Info]
```

### Request Confirmation
```
**✅ REQUEST SUBMITTED**

Your program request has been sent to our team.

**Platform:** Exness Forex
**Submitted:** _Just now_
**Channel:** @yourchannel

> ⏳ Referral link typically provided within 1-2 business hours

[📊 Back to Dashboard]
```

### Admin Notification (Action Required)
```
**🔔 NEW PROGRAM REQUEST**

**User:** John Smith (@johnsmith)
**Platform:** Quotex Binary
**Channel:** @johntrading

_Submitted: 5 minutes ago_

[✅ Approve] [❌ Decline]
```

---

## Visual Enhancement Elements

### Emoji Strategy
- **Section Headers**: Single relevant emoji for visual anchoring
- **Status Indicators**: ✅ Success, ⏳ Pending, ❌ Error, 🔒 Locked
- **Categories**: 🌐 Forex, 📈 Binary, ₿ Crypto
- **Actions**: 📝 Create, 💰 Money, 👥 Users, 📊 Stats
- **Avoid**: Excessive emoji decoration that reduces professionalism

### Divider Usage
Use emoji + dash patterns for visual separation in long messages:
```
💼 — — — — — —
```

---

## Accessibility & Clarity

### Readability Rules
- Sentence length: 12-20 words maximum
- Paragraph length: 2-3 sentences before line break
- Avoid jargon: Use "earnings" not "revenue attribution"
- Numbers: Always format with commas (1,234 not 1234)

### Error States
```
**❌ ACCESS DENIED**

The access key you provided is invalid.

> Please check for typos and try again
> Contact support if you need a new key

[🔑 Try Again] [💬 Contact Support]
```

### Success States
```
**🎉 CONGRATULATIONS!**

Your referral link is ready:

`https://exness.com/ref/ABC123XYZ`

||ABC123XYZ|| _(Copy this referral code)_

_Start sharing and earn immediately!_

[📊 View Dashboard] [💬 Need Help?]
```

---

## Platform-Specific Considerations

### Message Length Management
- Maximum 4096 characters per message
- Complex data: Break into multiple sequential messages
- Use "Continue reading..." pattern for long content

### Link Handling
- Always use inline buttons for actions
- Display URLs in `monospace` for copy-paste
- Deep links format: `https://t.me/botname?start=PAYLOAD`

### Media Integration
Not applicable - text-only interface maintains consistency and loads instantly on all connections.

---

## Quality Standards

Every message must pass this checklist:
✅ Clear hierarchy with proper markdown
✅ Actionable next step always visible
✅ Professional tone without being robotic
✅ Mobile-readable (tested at 375px width)
✅ No ambiguity in button purposes
✅ Appropriate emoji usage (enhancing, not distracting)
✅ Scannable in under 3 seconds