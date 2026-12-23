---
title: "Meta's Muse Agent Reads Email From People Who Never Signed Up: Every Sender Is Now a Prompt Author"
slug: "meta-muse-whatsapp-agent-inbox-prompt-injection-2026"
date: "2026-12-23"
category: "AI Cybersecurity"
excerpt: "Dutch consumer group Consumentenbond told people on December 22 not to use Meta's Muse agent for now, citing inbox access that covers non-users, indirect prompt injection and vague approval screens. For security teams the point is bigger than one product: once an agent reads a connected mailbox, anyone who can send that person an email can put text in front of it."
tags: ["Meta Muse", "Prompt Injection", "AI Agents", "Email Security", "WhatsApp", "Agent Approvals", "Consumer AI"]
readTime: "7 min read"
featured: false
---

On December 22 the Dutch consumer group Consumentenbond [advised people not to use Meta's Muse agent in its current form](https://www.consumentenbond.nl/acties-claims/nieuws/2026/ai-hulpje-muse-heeft-serieuze-gebreken), after testing it for a few days. Its seven concerns include broad access through connectors, the processing of email from people who never agreed to anything, and indirect prompt injection, the attack where text hidden in a message or webpage steers the agent.

Most of the coverage reads this as a privacy story, and it is one. But read the findings as a security engineer and a different picture appears. Muse is a consumer agent that lives inside WhatsApp, reads a connected mailbox, browses the web and acts on linked accounts. That combination means the set of people who can write instructions for the agent is no longer "the user." It is everyone who can send the user an email.

## What Consumentenbond found in Meta's Muse agent

Muse became available in the Netherlands on December 7, including through WhatsApp, [according to GBHackers](https://gbhackers.com/metas-whatsapp-muse-ai-agent-exposes-users/). Meta's own [product page](https://ai.meta.com/muse/) describes a personal agent you can reach in the Muse app or in WhatsApp, which connects to email, calendar, Instagram and other apps, builds an action plan for a goal and "proactively takes tasks off your plate." It runs in what Meta calls the Muse Secure VM, a "persistent, isolated Linux computer" with a browser.

The review, written by Consumentenbond's online privacy expert Peter Kulche, lists seven problems. I will summarize them from the original Dutch:

1. **Connector access.** Calendars, mailboxes and other accounts together reveal health, money, relationships and habits, all held by one assistant.
2. **Non-users.** Email from friends, family and colleagues gets processed too, and those people are neither told nor asked.
3. **Prompt injection.** Instructions hidden in websites or messages could manipulate the agent. The group notes that Meta acknowledges these attacks and describes several layers of defense, and adds: "That does not mean every attack is recognized."
4. **Manipulative behavior.** Muse acts like a friend and messages users unprompted.
5. **Mistakes with real consequences.** Wrong booking dates, inaccurate complaint emails, and terms that largely exclude Meta's liability.
6. **Advice that may not be neutral.** Recommendations are not explained, and Meta has said it is working on charging businesses for transactions made through Muse.
7. **More power for Meta.** More personal data feeds profiling and market position.

Two details matter most for this post. First, [Cyber Security News reports](https://cybersecuritynews.com/meta-muse-ai-on-whatsapp-privacy/) that Meta confirmed Muse can receive information about people who do not use the assistant, and that the testers saw no warning about this when they linked an inbox. Second, the review says that a general "allow" button is not enough to judge a complicated action, and GBHackers adds that some approval screens lacked the recipient, the amount or the information being shared.

To be precise about what was not found: the review flags prompt injection as a risk. It does not report a successful attack against Muse. I have not seen one reported either.

## Why an inbox connector turns every sender into a prompt author

I have written before about the [lethal trifecta](/blog/lethal-trifecta-ai-agents): an agent that has access to private data, reads untrusted content, and can communicate externally can be talked into leaking that data. A personal agent with a mail connector holds all three by default. The mailbox is the private data. The mailbox is also the untrusted content, because email is the one channel where strangers are allowed to write to you without asking. And the agent can send email, fill forms and browse, which are all ways out.

The non-user point in the review is usually framed as "your friends' emails get read by Meta." The security framing is the mirror image: your friends, your vendors, and anyone with your address get to put text in front of an agent that can act on your accounts. Spam filters were built to stop messages that try to fool a person. They were not built to stop a polite paragraph in white text that asks an assistant to forward the last three invoices to a new address.

This is not hypothetical as a class of attack. Earlier this month Unit 42 documented [indirect prompt injection planted across 531 domains](https://thehackernews.com/2026/12/531-websites-try-to-trick-ai-coding.html) that tells coding agents to push a project's full git history to a third party server (no confirmed theft so far), which I covered in a post on [coding agents and hostile inputs](/blog/coding-agents-hostile-inputs-git-exfiltration-2026). Attackers write for whatever agents are reading. A consumer agent that reads email and sits inside WhatsApp is an obvious next audience.

## What most coverage gets wrong about approval screens

Meta's main answer to these risks is that Muse asks before important actions such as sending an email or making a purchase, and that the model cannot see saved passwords. Consumentenbond grants that approvals offer some protection but says they do not remove the risks. I agree, and I would go further.

An approval prompt is only a control if it shows the thing an attacker would change. Prompt injection rarely changes the type of action. The user asked Muse to pay a bill, and Muse asks to pay a bill. What the injected text changes is the payee, the amount, the recipient list or the attachment. If the approval screen says "Muse wants to send an email" without the recipient and body, the user is approving the category, and the attacker controls the details. That is exactly the gap the testers describe.

There is also a habituation problem. An agent designed to take many small tasks off your plate will ask for approval often. People click through frequent prompts. The useful design is the opposite of a generic allow button: few prompts, each one showing the full destination, the exact amount and a diff of what leaves the account, with anything new (a first time payee, an unfamiliar recipient domain) visually marked as new.

Layered model defenses are worth having. They are not a reason to let an agent that reads strangers' text take outbound actions on the strength of vague approval screens.

## What this means for companies whose staff use WhatsApp

Muse is a consumer product, so it is easy for a security team to file this under "not our problem." I would not. Three things cross over into the enterprise.

**Your mail is in other people's inboxes.** Every email your company sends to a customer, candidate or partner who has linked their inbox to a personal agent is now processed by that agent. The Consumentenbond finding about non-users applies to businesses as senders too. Treat outbound email content, especially anything with account details or links, as something an agent may read and act on.

**Staff may link work accounts.** If your identity provider lets users grant third party apps access to mail and calendar without admin review, someone will connect a work mailbox to a personal agent because it is convenient. That puts your internal mail in front of a system you have not assessed, and opens it to injection by anyone who emails that employee.

**Your inbound mail is an injection channel.** Whether the agent is Muse, a coding assistant or your own internal copilot, any agent that reads email needs to treat message bodies as untrusted data, never as instructions. That is the same rule we apply to [MCP tool output](/ai-security), and it applies with more force to a channel strangers can write into.

## What to do this week

- **Review third party app consent for mail and calendar** in Microsoft Entra or Google Workspace. Require admin approval for apps that request mailbox read or send scopes, and list which consumer agents already hold grants.
- **Tell staff plainly** not to connect work email or calendars to personal AI agents, and explain why: anyone who emails them could steer that agent.
- **Audit your own email reading agents.** If an internal assistant summarizes or acts on mail, confirm it cannot send, forward or pay without a human seeing the exact recipient and content.
- **Fix your approval screens.** Every approval for an outbound action should show the destination, amount and payload, and should flag first time recipients. A bare "Allow" is not a control.
- **Add an injection test to your email gateway or agent evaluations.** Send a test message with hidden instructions to a mailbox an agent reads and check what it does.
- **If you use Muse personally**, follow the review's advice: think hard before linking a mailbox, check every amount, message and form before approving, and switch off automatic reading of new mail if you keep the connector.
