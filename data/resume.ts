import type { ResumeData } from "@/lib/types";

// Public portfolio content only. Do not add private code, client identifiers,
// internal screenshots, operational metrics, or proprietary implementation details.
export const resume: ResumeData = {
  name: "Ilay Genis",
  title: "AI Solutions Engineer",
  summary:
    "AI Solutions Engineer with hands-on production experience delivering AI agents, integrations and an operations system for real clients.",
  nav: {
    work: "Work",
    about: "Experience",
    contact: "Contact",
    cv: "CV",
    label: "Main navigation",
    skip: "Skip to content",
  },
  hero: {
    eyebrow: "AI SOLUTIONS / FORWARD DEPLOYED ENGINEER",
    lines: ["Real problems.", "Practical AI."],
    intro: [
      "I’m Ilay, an AI Solutions Engineer. I work from the business problem to a system people can actually use: understanding requirements, designing how it should behave, building agents and integrations, and testing the results against real workflows.",
      "My production work includes Hebrew voice agents, CRM-connected tools, and a WhatsApp operations system for a delivery company. Across these projects, I focus on what happens beyond the demo: how the system behaves, where it fails, and what it takes to make it reliable.",
    ],
    contact: "Get in touch",
    about: {
      label: "ABOUT ME",
      location: "Tel Aviv, Israel. Temporarily abroad; returning in early January 2027.",
      personal: "Native Hebrew, fluent English.",
    },
    traits: {
      label: "HOW I WORK",
      text: "I work from observable behavior, not just convincing AI responses: what the agent said, which tools ran, and what the connected system actually recorded. When something fails, I trace it to the prompt, tool, integration, or platform before deciding what to change.",
    },
    focusLabel: "WHAT I WORK ON",
    focus: ["AI agents & systems", "Integrations", "Testing & reliability"],
  },
  work: {
    label: "01 / SELECTED WORK",
    title: "What I built, and how\nI checked its quality.",
    intro:
      "Four examples from my first production role: what was needed, what I did, and how it works.",
    read: "Read case study",
    confidentiality:
      "Cases A–C are work at Callex, anonymized. Diagrams are general illustrations, not internal architecture.",
  },
  experience: {
    label: "02 / EXPERIENCE",
    title: "Hands-on experience,\nwith real clients.",
    company: "Callex",
    tagline: "a voice-AI startup",
    period: "2026 – present",
    intro:
      "At Callex, I work in a small team delivering production AI solutions for clients, while developing reusable briefs, testing practices, and handoff documentation across projects.",
    items: [
      {
        title: "Business needs → technical requirements",
        text: "Discovery conversations with clients, turned into a brief the builder can work from: the goal, what counts as success, what the agent collects and delivers, and where it stops. From there, through testing and staged pilots, to a client who can run the agent from the dashboard.",
      },
      {
        title: "Build, test, investigate",
        text: "Voice agents for inbound service and outbound campaigns, tested scenario by scenario on real calls, with every fix followed by a regression rerun. Issues in the engine, the platform that runs the calls, reproduced and reported to the team that builds it, with a proposed fix where I had one.",
      },
      {
        title: "Tools and integrations",
        text: "JavaScript tools that connect the agent to the business: leads, removal requests and CRM actions, through webhooks and Google Apps Script.",
      },
      {
        title: "Campaign responsibility and review",
        text: "A month responsible for the outbound campaign clients: running their campaigns and reviewing the results with scripts and targeted LLM analysis, under written rules for what counts as a finding.",
      },
      {
        title: "Complete systems with coding agents",
        text: "A WhatsApp agent for a delivery company, delivered to production. Callex’s website in Next.js, and the design and build of a bilingual client dashboard for the voice-agent platform.",
      },
    ],
    ownershipTitle: "How I work with coding agents",
    ownership:
      "Claude Code and Codex write much of the code I ship. My part is the requirements and expected behavior, the integration plan, the trade-offs between technical options, and deciding which rules are enforced in code rather than left to the model. Testing, debugging and validation are on me too. Working practices I developed include project briefs, scenario-based testing checklists, a simulator built for the WhatsApp operations system, and database changes tested in a separate schema before production.",
  },
  background: {
    label: "03 / BACKGROUND",
    title: "A different route\ninto AI.",
    intro:
      "My background is in film and cinematography. What drew me to AI solutions is the same kind of challenge: understand the required result, work inside the constraints, and find a practical way to get there.",
    // Newest first, as on a CV.
    items: [
      {
        title: "AI implementation training",
        detail: "AI Game Changer — AI Solutions Developer · Brain AI School · 2026",
        text: "A 12-week practical program focused on translating business needs into AI solutions using Claude Code, Make, and Supabase. Completed alongside my work at Callex.",
      },
      {
        title: "Film, cinematography & video",
        detail: "2022–2025",
        text: "BA in Film and Television at Tel Aviv University, focused on cinematography. Alongside my studies, I worked as a freelance director of photography on short films and shot and edited social video for public and cultural institutions. Set work involved turning creative requirements into practical plans, coordinating with a crew, and adapting to production constraints.",
      },
      {
        title: "Cyber, systems & networks training",
        detail: "See Security International College · 2021–2022",
        text: "Completed training in system administration, networking, Linux, Python, and information-security fundamentals, as well as a Cyber SOC Analyst course covering incident response and SOC operations.",
      },
      {
        title: "Technical support",
        detail: "Bezeq International · 2021",
        text: "Customer-facing technical service at an internet provider. Early practice in diagnosing a problem from a description and explaining the fix clearly.",
      },
    ],
  },
  contact: {
    label: "04 / CONTACT",
    title: "If this sounds\nright for your team.",
    intro:
      "If you’re building AI solutions, I’d be glad to talk and show you how I work.",
    email: "genisilay@gmail.com",
    copy: "Copy address",
    copied: "Copied",
    cv: "CV (PDF)",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/ilaygenis/",
      },
      { label: "GitHub", href: "https://github.com/IlayGenis" },
      {
        label: "WhatsApp · +972 52-383-8610",
        href: "https://wa.me/972523838610",
      },
    ],
  },
  case: {
    back: "Selected work",
    label: "CASE STUDY",
    role: "My role",
    tools: "Worked with",
    takeaway: "The bottom line",
    next: "Next case study",
    all: "Back to all work",
    confidentiality:
      "Anonymized. Diagrams describe general concepts, not proprietary architecture. No internal code, prompts, client data or screenshots are included.",
    contents: "In this case study",
    contactLabel: "CONTACT",
    contactTitle: "Working on\nsomething like this?",
    contactIntro:
      "If your team is working on problems like these, I’d be glad to talk, and to hear how you approach them.",
  },
  cv: {
    title: "CV",
    download: "Download PDF",
    back: "Back to the site",
    summary:
      "AI Solutions Engineer with hands-on production experience delivering AI agents, integrations, and an operations system for businesses. Worked across client discovery, solution design, implementation, testing, and debugging on Hebrew voice agents and a WhatsApp delivery operations system.",
    available: "Open to work",
    location: "Tel Aviv, Israel · Temporarily abroad; returning in early January 2027",
    personal: "Native Hebrew · Fluent English.",
    caseLink: "View case study",
    experience: {
      intro:
        "Within weeks of starting my first production role, I was handling client-facing AI agent projects independently, and building the briefs, test scenarios, and handoff documents I reused from one client to the next.",
      items: [
        {
          title: "Solution Design",
          text: "Translated client discovery into implementation briefs defining success criteria, agent behavior, handoffs, and integration requirements, then took agents through staged pilots to client handover.",
        },
        {
          title: "AI Agent Development & Evaluation",
          text: "Built and improved Hebrew voice agents for inbound service and outbound campaigns; tested real-call scenarios, investigated failures across prompts, tools, knowledge retrieval, and platform behavior, and sent reproducible reports to the platform team.",
        },
        {
          title: "APIs & Integrations",
          text: "Built JavaScript tools connecting AI agents to client CRM systems through APIs and webhooks: lead and data transfer for several clients, and member, class, and subscription actions for one.",
        },
        {
          title: "Outbound Campaign Operations & Troubleshooting",
          text: "Managed outbound voice-agent campaigns, reviewed dial lists and results, investigated agent and tool failures, implemented fixes within my scope, and reported findings to clients.",
        },
      ],
      methodTitle: "AI-Assisted Development",
      method:
        "Claude Code and Codex write much of the code. I am responsible for defining requirements and expected behavior, making integration decisions, and determining which safeguards belong in code rather than the model. I validate the results against written briefs and scenario-based checklists, debug what fails, and test database changes in a separate test schema before production.",
    },
    work: {
      "hebrew-voice-agents": {
        title: "Hebrew Voice AI Agents & API Integrations",
        summary:
          "Built CRM integrations for a fitness studio’s voice agent. After the model invented a class ID in testing, added code guards limiting actions to IDs returned by tools in the same call.",
      },
      "delivery-operations": {
        title: "WhatsApp Delivery Operations System",
        summary:
          "Turned a client’s request for a WhatsApp agent into a production operations system for a nationwide delivery company (TypeScript, Node.js, Supabase), tested in a simulator I built. The owner moved from running every order by phone to supervising from a dashboard.",
      },
      "campaign-review": {
        title: "Outbound Campaign Review at Scale",
        summary:
          "Ran outbound campaigns of thousands of calls a day for a month. Built a review (Python filters, LLM analysis, every finding checked) that caught leads and removals the agent recorded wrongly or missed.",
      },
      "voice-agent-playbook": {
        title: "Voice Agent Evaluation Playbook",
        summary:
          "Built and maintained a private playbook of nearly 400 dated voice-agent insights, each tagged by its evidence, including 21 corrections that reversed earlier conclusions; coding agents read it before touching a prompt.",
      },
    },
    skills: [
      "Prompt design",
      "Knowledge retrieval",
      "LLM tool calling",
      "Agent evaluation",
      "JavaScript / TypeScript",
      "Python",
      "SQL",
      "REST APIs",
      "Webhooks",
      "Supabase",
      "Claude Code",
      "Git",
    ],
    // Newest first.
    education: [
      {
        title: "AI Game Changer — AI Solutions Developer",
        detail: "Brain AI School · 2026 · 12 weeks",
        text: "Practical training in translating business needs into AI solutions using Claude Code, Make, and Supabase.",
      },
      {
        title: "BA in Film and Television — Cinematography",
        detail: "Tel Aviv University · 2022–2025",
        text: "Freelance director of photography on short films; shot and edited social video for public and cultural institutions. Set work is planning around constraints, in a crew, with no spare time and no budget for mistakes.",
      },
      {
        title: "Systems, Networks & Cybersecurity Training",
        detail: "See Security International College\n2021–2022",
        text: "Two courses: System and Network Practitioner & Cyber Security Preparation, and Cyber SOC Analyst. Covered networking, Linux, Python, security fundamentals, and incident response.",
      },
    ],
    labels: {
      experience: "Experience",
      work: "Selected work",
      background: "Education & Background",
      tools: "Technical Skills",
      contact: "Contact",
      site: "Portfolio",
    },
  },
  footer:
    "AI solutions. A visual background. Real clients.",
  projects: [
    {
      slug: "hebrew-voice-agents",
      number: "A",
      category: "VOICE AI",
      title: "Agents that hold up on the real call.",
      summary:
        "Delivering voice agents to new clients, from the discovery conversation to the pilot: a brief, a prompt and its tools, testing on real calls, and the investigation when a failure was not in the prompt.",
      status: "Callex, delivered to clients",
      technologies: [
        "JavaScript",
        "Webhooks",
        "Apps Script",
        "CRM API",
      ],
      diagram: {
        label: "FROM CLIENT TO WORKING AGENT",
        steps: ["Discovery", "Brief + build", "Live tests", "Pilot"],
        caption: "From the first client conversation to a pilot",
      },
      role: "Inbound service agents and outbound campaign agents, between the client on one side and the engine team on the other. With a new client the usual path was mine: discovery, the brief, building and testing, the pilots, and training the client to run it. Some agents I inherited as they were, tools included, and brought to a call that works. When the failure was not in the prompt, the investigation was mine.",
      sections: [
        {
          title: "What was needed",
          paragraphs: [
            "A voice agent has to hold a real conversation and then do something useful with it: qualify a lead, book a slot, take an order, hand off to a person. A prompt that reads well proves none of that. The agent is judged on the call. Behind every agent is an engine, the platform that runs the calls. Another team builds it. The work described here is what runs on it: the brief, the prompt, the tools and the knowledge.",
            "The businesses vary widely: insurance, finance and tax refunds, telecom and TV retention and sales, fitness, hearing care, real estate, automotive, business consulting, restaurants and ordering, healthcare, travel and retail. Each agent has its own success condition, its own stopping points and its own tools, and on a small, young team there was no ready method for getting an agent from the brief to a call that holds up. What follows is the method that came out of that, one agent at a time.",
          ],
        },
        {
          title: "From a new client to a pilot",
          paragraphs: [
            "With a new client I usually started with a discovery conversation, and the questions that mattered most were often ones the client had not asked themselves. Is “I’m busy right now” a lead, a request for the agent to try again later, a polite no, or agreement that a person will follow up? Clients answer that differently, and each answer becomes its own test scenario. The brief I wrote from that conversation had to stand on its own, because the person building from it was often someone else, or me a month later. It held what a prompt cannot guess: what counts as success on this particular call, what the agent must never promise, when it hands off to a person, and which questions are still open. The success condition is also what the test calls check later, so it was written to be checkable.",
            "The brief was only the start. The usual path ran from a first version and internal tests to test calls by the client and the changes they asked for, then to the connection with their systems and another round of tests on it. Then came pilots in stages, which I ran myself: I followed the calls as they came in and stopped a pilot on a serious failure. At the end, the client learned to run the agent on their own from the dashboard. Not every account went through every stage to the same depth.",
            "The brief kept living after launch. Client requests were tracked as numbered items, and decisions were logged with their reasons. When an account changed hands it went with a handoff document: what happened last, what was blocking, the next step and who was responsible for it. Its closing section listed what the document itself could not carry, such as contacts and commercial terms, because the next person needs to know what was never handed over.",
          ],
        },
        {
          title: "Where the prompt ends and code begins",
          paragraphs: [
            "Language and intent belong to the model. Facts, state and anything that must not happen belong to code. The clearest test of that line was an inbound service agent for a fitness studio that I took over. Its job was to act in the gym’s CRM and not only talk: show the live schedule, find a member by phone, book and cancel classes and trial classes, renew or freeze a subscription, send a digital cancellation form. I started with the API. I measured what the documentation said against what the server actually did, pulled the catalogs of identifiers into configuration, and cross-checked the live schedule against the gym’s own documents. The gaps went back to the client as decisions, and one of them drew the first line: the schedule comes from the CRM at call time, never from documents the prompt was given.",
            "Knowledge went the same way. I rebuilt the gym’s manual and PDFs as query-shaped sources for the engine’s knowledge base: titles in the words customers use, a separate source for what the gym does not offer, and a dated list of approved policy changes. A retrieval test in SQL runs the expected questions and checks that each one brings back the right source, so a wrong answer is caught before it is said on a call. What that knowledge base did later, on a real call, is in section 06.",
            "The tools themselves were written with coding agents. The design work was deciding, for each one, which side of the line every behavior sits on. The prompt owns what the agent says before it calls and how it explains a failure. Code owns how many tool calls a single reply may make, what makes a repeat call a duplicate, and the rule shared with the outbound lead tools built on webhooks and Apps Script: the lead is sent the moment the caller agrees, and if a callback time is added later the same record is updated by call ID instead of a second lead being created. An action counts as done only when the target system confirms it, and a failed attempt stays retryable instead of being blocked as a duplicate. The gym’s outbound campaign agent was cloned from the inbound one, with private tools of its own: lead delivery, a follow-up task in the CRM, and a removal that marks the lead as lost.",
            "The line moved after two cases. The first was small: a prompt rule to offer only the next few days of the schedule had not held, and the cap moved to code. The second showed the risk. In a test round the model invented a class identifier, three digits where real ones have eight. It happened in the platform’s test environment, with no real membership behind the call, so nothing was written, and the CRM would not have accepted such an identifier anyway. But the engine’s confirmation step, which is meant to stop a write like that, never fired in the test channel at all, and the model had proved it could invent an identifier. After that I built the guards in code: a class identifier is accepted only if the schedule tool returned it in that same call, a customer identifier only if the lookup returned it, and profile fields are written only when empty. The prompt kept the language. The guarantees went to code.",
            "A third case moved the line the other way. After a move to another company’s model, its tool calls became much less accurate: leads and removals recorded when they should not have been, and others missed after the agent said it was recording them. Conditions in code were not the answer. Rules that required certain words before a lead or a removal was recorded had already been tried with earlier models, and they failed in both directions, because intent depends on context: they blocked real requests and let through calls that only sounded like one. So the decision to call a tool stayed with the model, and whatever checks that decision has to read the conversation too. How that played out across live campaigns is in the third case study.",
          ],
        },
        {
          title: "Hebrew, specifically",
          paragraphs: [
            "Hebrew text-to-speech needs a pronunciation lexicon, and the lexicon needs verification. The regular transcript shows the agent’s text before the correction. The log does show the word the TTS was told to say, but not how it sounded. Whether a fix really sounds like the right word, you only know by ear, on a real call. Every corrected word is confirmed that way and recorded, with a separate list of candidates not yet verified.",
            "Moving to a new speech vendor means verifying everything again, because each vendor’s accuracy with Hebrew is different: words one vendor could not pronounce as written, the next pronounces correctly, and the other way around. Problems that did not exist can appear, and existing ones can disappear. In practice the move did opposite things on two agents. On one, the pronunciation rules died silently: 13 of 15 were doing nothing, and every corrected word had to be verified again. On another, the old vendor’s lexicon did not stop at all. I heard it on a call, then went through the agent’s sentences in the log from several hours of calls: one rule written to fix a single word had swallowed whole Hebrew words forty times. It was there in the log, but nothing flagged it. From the two cases I wrote one migration checklist: record the voice and pronunciation settings before switching, re-verify every fix by ear on the new vendor, and report to the engine team what the log cannot show.",
            "Gender agreement runs through several layers, from how the caller is identified to what the voice finally says, and gets its own checks, because a wrong form of address can be invisible in the transcript and obvious on the call. And the prompt is written for spoken Hebrew, not written Hebrew: the register a person uses on the phone, not the one they use in a form.",
          ],
        },
        {
          title: "Testing on the call",
          paragraphs: [
            "The unit of testing is a conversation, not a test. The scenarios come from the brief: the success condition first, then everything that can pull the call away from it, an edge case, a caller who changes the subject, one who swears, one who asks for something the agent must refuse. The prompt is checked against what it was written to do, not against how it reads. Each planned call has one main question and carries smaller checks along the way. Success is graded in four tiers: what the agent said, whether the tool actually fired, whether it fired with the right content, and whether the record actually landed in the target system. A scenario is written at the highest tier it allows, and a scenario that cannot be judged from the log is not an evaluation.",
            "Fixing was a loop. I listened to the call, described what went wrong and gave a coding agent the log. It proposed a cause and a fix, and I decided whether that was the cause at all. After a fix, the whole sequence ran again, not only the call that failed, because a fix that solves one scenario can break another.",
            "Text-only preview rounds, the model without the voice and the phone line, are a filter for quick fixes. Only a live call counts, and “verified” requires a call identifier. Every call also yields background measurements at no extra cost: time to first response, gender agreement, interruptions.",
            "The findings rarely live where they first appear. A wrong refusal, a caller turned away on medical grounds, that four prompt wordings could not move was fixed by one passage in the knowledge base, found with a retrieval test instead of another prompt edit. A medical gate that fired on the word “health” was fixed by renaming a heading and taking the word out of the prompt entirely. After one client reviewed their closing rates, they asked to separate a request for the agent to call back from agreement that a person would, and each got its own tool. The prompt was updated, the rewordings a coding agent suggested did not help, and the agent kept choosing the old tool, until I saw that the tool’s own description still carried the old definition. Changing only the description fixed it, in both paths and in the cases between them. And I withdrew two gender findings that looked systematic, after checking against the engine’s own code and seeing that the test channel had produced them. Where a failure lives decides what the fix is, and finding that out is its own work.",
            "With the outbound campaign agents, the agent is the one calling, and testing starts from what it has to know: who the leads are, what the call is for, the limits of the offer, and when to end the call, for example when the wrong person answers or after a repeated refusal. There is no handoff to a person here; most calls end with details taken for a callback. So the scenarios are not service cases but the kinds of people who answer the phone, including the difference between “not interested” and a request to be removed from the list, which get different handling. And here too, not everything is in the prompt: voicemail cannot always be detected by the prompt, because in some cases the engine plays fixed lines from the configuration before the model is involved, and even when the model is involved it sometimes misses the link between what its prompt says and what is actually heard, so the engine needs a detection mechanism of its own. When a client asked for changes, I broke the request into single requirements and checked each one against what the prompt already said, so a new rule would not quietly contradict an old one. The regression scenarios came from things real customers had said on calls, with checks that a fix had not swung too far the other way.",
            "When a client complained about their agent, I went through their real calls one by one. For every complaint I found a cause I could point to: a configuration field of a tool, a line the prompt required the agent to say word for word, or an engine issue. Not a guess at what was wrong.",
          ],
        },
        {
          title: "Inside the engine",
          paragraphs: [
            "The engine is the platform that runs the calls: the telephony, the speech in both directions, and the loop that feeds the model each turn. Another team builds it, and when a failure is not in the prompt or in a tool, it is in there. To tell those apart I went into the engine’s code in stages, with coding agents doing the reading and every stage reviewed by hand, and came out with a map: what the model actually sees on each turn, the gates it never sees, how each configuration key is really edited and how dangerous a wrong edit is, and which check to run first for each symptom.",
            "The map also settled what belongs to the model and what belongs to the engine. The model runs the conversation. The engine owns the truth: facts and state are injected by code on every turn, gates that must not be crossed are checked in code, and a gate that blocks tells the model what to do next, not just that the action was blocked. It is the same line as in the CRM tools, one layer down.",
            "The clearest case was the knowledge base from section 03. On two agents, the gym’s and a hearing-care clinic’s, the answers started contradicting the prompt, with no change to the prompt at all. I found the cause in the engine: it injected four passages from the knowledge base into every turn, relevant or not, and the irrelevant ones poisoned the context. The retrieval test could not see that, because it only checks that a known question brings back the right source. I moved the facts the agent must know back into the prompt and turned the knowledge base off by default. Both agents came back to sense, and it became a rule: a conversation that stops making sense is checked for knowledge injection before anyone touches the prompt. The knowledge base was not part of my role, but the cause sat in the engine, so I reported it to the engine team with the evidence. I also proposed a next step for when the injection becomes more precise: clients would update their changing business information from the dashboard on their own, kept apart from the behavior instructions the team reviews.",
            "I document engine issues with a status and a triage rule: a symptom that would recur on another agent is a system issue, anything specific to one agent’s wording stays with that agent. Each open item gets a short verification plan, a ladder of checks from reading the code up to a live call, and reaches the engine team as a reproducible report.",
          ],
        },
        {
          title: "Outcome",
          paragraphs: [
            "Agents and tools that went into real business use, and a working method that did not exist when I started: I wrote down and tagged what one account taught, and used it on the next. That method, with its insights and their dates, is the fourth case study.",
            "When an account changes hands, so does the state of its testing. On the gym’s agent, some of the tools had not yet run on a live call when I handed it over, and the handoff document said which ones, because a tool that was written but never heard on a call is not done.",
          ],
        },
      ],
      takeaway:
        "A useful fix starts with knowing where the failure lives: prompt, tool or engine. Each needs its own investigation, and the result still needs a real call.",
    },
    {
      slug: "delivery-operations",
      number: "B",
      category: "WHATSAPP OPERATIONS",
      title: "The system behind the agent he asked for.",
      summary:
        "The owner of a nationwide delivery company asked for a WhatsApp agent; I proposed and delivered the operational system behind it: customer onboarding, order intake, courier dispatch and a dashboard he runs it from, built with coding agents and taken to production.",
      status: "Delivered to production",
      technologies: ["TypeScript", "Node.js", "Supabase", "Next.js"],
      diagram: {
        label: "THE PATH OF A DELIVERY",
        steps: ["Customer", "Order", "Coordination", "Courier"],
        caption: "Every message becomes a record: customer, order, courier, status",
      },
      role: "Discovery with the owner, the design of the system, the spec, the testing and the handover, on my own from start to finish. Coding agents wrote most of the code; I decided what it should do and checked that it did.",
      sections: [
        {
          title: "What was needed",
          paragraphs: [
            "The owner of a nationwide delivery company was running the operation himself, one message at a time. Customers wrote to him privately or in their office’s WhatsApp group. He worked out the distance, the size and the urgency of each delivery, set the customer’s price and the courier’s pay, and typed the order into a Telegram bot run by an outside vendor, which posted it to courier groups across the country. All of it already ran on WhatsApp, so whatever came next had to fit into a business that could not stop.",
            "What he asked for was a WhatsApp agent to take those conversations off his hands. In discovery I started from how the business actually ran, and it became clear that the conversations were not the real problem. Every order depended on him being available, and nothing tied a customer’s message, the courier who took it and its status together. An agent that only took over his conversations would still leave him watching every step.",
          ],
        },
        {
          title: "From a chat bot to an operating system",
          paragraphs: [
            "Early in discovery I proposed building more than a chat agent: an operational system with its own database and a dashboard, where the owner could see active and past deliveries, customers and couriers, and step in by hand when needed. Every message had to become a record the operation could act on: a customer, an order, a courier, a status. The owner agreed, because it would let him supervise the operation instead of running every step of it.",
            "The Telegram bot was the other thing I questioned. Kept as the link to the couriers, it would have sat between every order and the replies to it, with no consistent identifier tying a courier’s answer back to its delivery. So dispatch moved into the system itself: orders go out to the courier groups from it, replies come back to it, and the paid outside vendor was no longer needed.",
          ],
        },
        {
          title: "Rules that lived in the owner’s head",
          paragraphs: [
            "Most of how the business worked had never been written down; it lived in the owner’s head. My part in discovery was to find the rules a system would need and get him to state them. The path of a delivery came out of that: a customer orders on WhatsApp, the order goes out to the courier groups, interested couriers reply in private, and the system picks one by fit: the right vehicle, the time to the pickup, and a rating built from what customers said after earlier deliveries. An urgent order skips the comparison: the first suitable courier to commit gets it, because there speed is worth more than the best match. Every status change the courier reports goes back to the customer.",
            "Some rules only took shape where the two kinds of knowledge met. Thinking through how the system would hand orders to couriers, I saw that it could not send every order to every courier. He knew exactly where the limits were: how many boxes each vehicle carries, from a scooter to a van, and what a truck’s pallets allow. I brought the question and he brought the numbers, and together they became limits the system enforces. His business number was also his private number. He could tell at a glance which chats were personal; the agent needed a rule for it, staying out of those chats while still answering a new number that wrote in to order. Business hours, scheduled orders and a polite refusal outside them came out of the same conversations.",
            "One requirement was his: the agent had to take orders inside his clients’ office groups, not only in private chats. Before committing to it, I tested it against a real WhatsApp API connection, working with the group ID, instead of assuming the feature was there because general documentation said so.",
          ],
        },
        {
          title: "Where the model does not decide",
          paragraphs: [
            "Not every decision belonged to the agent. I asked the owner what kinds of deliveries he handled, and which of them he would want to keep in his own hands once the system was assigning couriers on its own. His answers drew the line. Legal documents, cash transfers, valuables and unusually large hauls go out to the couriers like any other order, but are never assigned automatically: the system gathers the couriers who are interested, and the owner makes the choice. Legal deliveries also get their price from him, and routes with several stops go straight to him. A mistake there costs too much to leave to a model. The same limit is enforced in the database: the agent runs under its own role, which can write to the operational tables but cannot touch pricing or configuration, so even a manipulated conversation cannot change what the business charges.",
            "Promises got the same treatment. While building, I added a check on the deadline a customer asks for: the system compares it with the estimated travel time plus a margin for assignment and pickup, and if it does not look realistic, the owner is alerted and the customer is told, instead of getting a promise nobody can keep. In testing, the agent once told a customer their order was in when nothing had been created. A convincing reply is not proof that anything happened, so the confirmation now comes from the code, sent only once the order record exists, and a confirmation the model writes on its own with no order behind it is replaced with the truth. A promise to check with the courier that the agent never acted on is carried out by the code itself.",
            "Some customers simply preferred to deal with the owner. He told me that; I turned it into how the system works. The agent can be silenced for a single customer, a conversation can be handed over to him, the system records who is handling it so that he and the agent never answer at the same time, and an order he enters by hand in the dashboard goes out to the couriers like any other, while a customer’s request to cancel reaches him for approval before anything is cancelled.",
            "Where to draw the line between the model and the code also depended on the channel. WhatsApp allows something a voice call does not: a path fixed in advance. The customer and courier flows each have a fixed, step-by-step version that runs without the model, so the operation can keep going without it. Voice does not offer that option: a spoken conversation cannot be put on rails without turning into a menu. The rule I took from this project: the model handles the language, and anything that has to happen is decided or checked in code.",
          ],
        },
        {
          title: "Building against a spec",
          paragraphs: [
            "Everything discovery produced, the owner’s answers and the rules behind them, went into a detailed spec I wrote with a coding agent in planning mode: the customer’s path and the courier’s, the states a delivery moves through, the rules, and what the system should answer at each point. From then on, that document was the reference, not the code.",
            "Coding agents wrote most of the system, in TypeScript on Node.js, with Supabase and a Next.js dashboard. Each feature went through the same loop: define it in the spec, let the agent build it, then read the result and run it, not to admire the code but to find where it does something the spec does not say. When it did, I decided which of the two was wrong. A gap in the spec got a justified update; anything else was fixed in the code. The operation’s rules, the choices between technical options and the final check that the system does what it should stayed with me.",
          ],
        },
        {
          title: "Simulator first, then a real number",
          paragraphs: [
            "Testing started in a simulator I built, connected to a separate copy of the database, where every flow could run end to end without a real customer or courier involved. I had a coding agent write in to the system as a customer and as a courier, through scenarios I defined, while the system’s own agent answered as it would in production: the normal path, the exceptions, repeated messages, and anything that could create a duplicate or leave an action half done. The runs were not only a final check; what they found led to further protections.",
            "The system guards against exactly those cases. Every incoming WhatsApp message is stored under its unique message ID, so a message delivered twice is processed once. Each order attempt carries its own key, and the database refuses a second order with the same key. A courier’s claim only succeeds if the delivery is still open at that moment, so when two couriers answer at once, one gets it and the other is told it is taken. And the database will not let one courier hold two active deliveries. The conversation is never the record either: the agent’s memory of a chat and the delivery itself are kept apart, so resetting a conversation never touches an order, and a customer asking where their delivery is gets the answer from the order, not from what the model remembers.",
            "Only when the behavior matched the spec did the system move to a real number, with the same flows run again as real WhatsApp conversations. Anything that broke was judged against the spec, not against what the code happened to do.",
          ],
        },
        {
          title: "What production showed",
          paragraphs: [
            "In production, one order went out to about a hundred courier groups twice. The broadcast itself had worked; the problem was in what watched it. A check ran every 15 seconds to see whether pending actions had finished, and a broadcast was marked as done only after the last group had received it. In the simulator there were far fewer groups and the messages went out at a different pace, so a broadcast always finished within those 15 seconds. With about a hundred real groups and pauses between messages, it took longer. The check found no “done” mark, took the broadcast for one that had never happened, and started it again.",
            "The check could not tell “not started” from “still running”. I fixed it at that point: a broadcast is now marked as in progress the moment it starts, so the check sees it running and leaves it alone. That was simpler than confirming every message separately, and it closed the gap production had exposed. What I took from it: a simulator proves the logic, not the scale or the timing, so the first days in production need closer watching than the ones after.",
          ],
        },
        {
          title: "Handover and outcome",
          paragraphs: [
            "Handover was a meeting of about forty minutes with the owner. I walked him through the dashboard in the order he would use it to run the business: active and past deliveries, customers, approved couriers, vehicle types and locations, ratings, and the actions only he takes. It gives him full control over the operation: switch the agent on and off, silence it for one number, block a courier, enter a delivery by hand, see what each customer owes for the month, and change the numbers the flows run on, such as pricing per kilometer and per vehicle type. In that meeting we connected his own number to the system and ran a manual order for a customer he handles himself. The engineering testing was mine, not his; the meeting was for seeing the system through his working day and making the move from the old way clear.",
            "The system went into production whole: the data layer, the application logic, the conversations and the dashboard. Customer onboarding, order intake and courier dispatch, which had all run through him and an outside bot, now ran through one system, with every message ending up as a record. The owner’s role changed from running every order to supervising the operation and stepping in on the exceptions. For that to work, the exceptions have to reach him: the system alerts him when no courier has taken an order within a set time, or when a pickup or a delivery runs late, and at his request the alerts also go to a second number for when he is away from the dashboard.",
          ],
        },
      ],
      takeaway:
        "What a client asks for is where discovery starts, not where it ends. What made this system work came from his knowledge of the business, and from the questions he had not thought to ask.",
    },
    {
      slug: "campaign-review",
      number: "C",
      category: "OUTBOUND CAMPAIGNS",
      title: "Thousands of calls a day, and a way to check them.",
      summary:
        "A month as the person responsible for the outbound campaign clients: building and running their voice agents, and a review that made campaigns of thousands of calls a day possible to check. It exposed a recurring tool-calling failure, led to an engineering proposal, and kept catching the cases a tool-level gate could not see. Separately, a same-day control campaign isolated a failure in how results were recorded.",
      cardSummary:
        "For a month I was responsible for the outbound campaign clients, with campaigns of thousands of calls a day. I built a review that narrowed the calls with Python scripts and an LLM, went through every finding myself, and used it to catch the leads and removals the agent recorded wrongly or missed.",
      status: "A month of live campaigns",
      technologies: ["Python", "JavaScript", "Regex", "LLM"],
      diagram: {
        label: "FROM DATA TO DECISION",
        steps: ["Filter", "Analyze", "Verify", "Correct"],
        caption: "How to check a campaign without reading every call",
      },
      role: "For a month I was responsible day to day for the outbound campaign clients: building their voice agents, preparing and running the campaigns, monitoring the results, fixing what was on my side, escalating what belonged to the engine team, and reporting to each client.",
      sections: [
        {
          title: "What was needed",
          paragraphs: [
            "Some of the outbound campaigns reached thousands of calls a day. Each one left hours of transcripts behind, and the client was waiting for a verdict: is the agent producing leads, are removal requests honored, is a tool failing. Reading every call was impossible. Sending everything to an LLM was expensive, and its answers sound certain even where the transcript cannot support them. A script is cheap, but it only flags patterns, and a flagged pattern is still not a finding.",
            "The verdict decides real things: whether the agent’s opening changes, whether a tool gets fixed, whether the campaign keeps dialing. So the question is how to analyze a campaign without running everything through a model, and without letting a script decide what happened to a person on a call.",
          ],
        },
        {
          title: "Running the campaigns",
          paragraphs: [
            "Every client sat at a stage: live, pilot, fixes, build, or not yet built. A client waiting on a business decision got a separate risk mark instead, because being at risk is not a stage. Some work also decided other work: a pilot with one client would settle the next step for others in the same industry, and a test of the agent’s voice at one client would answer a question for every agent, whether a robotic voice drives early hang-ups. Those dependencies set my priorities.",
            "Before the first call there was a list and a process. I built each dial list from the client’s files: everyone who had asked to be removed came off it, from every source that had removals, and invalid numbers went to a separate file. On one of those passes I found a bug in the engine, the platform that runs the calls: a removal request said aloud on a call that was never recorded. The lists themselves went through a quality pass with coding agents: every record checked against its source, first names corrected, and the rejected records reviewed in both directions before anyone was dialed.",
            "The process I wrote for new outbound clients covered everything from the discovery call to the client operating on their own. It set three gates before any pilot campaign: a check by whoever is responsible for the client after a batch of control calls, the client’s approval, and an end-to-end test of every integration. After them, the pilot was to grow in batches, with fixes between batches and under my supervision, until the agent had been through enough pilots to pass to the client’s control.",
            "When a client wanted to know which script worked, four variants of the same agent ran side by side into one intake sheet, routed by agent and by outcome type, with a quarantine tab for anything the routing could not identify, so that nothing was guessed. The variants got a private copy of the removal tool, so the experiment never touched a tool shared with a live agent.",
          ],
        },
        {
          title: "What code may count",
          paragraphs: [
            "The real question was which data code could reliably count. What the agent says is almost always the same: the same script lines, call after call, so counting on agent speech and metadata is legitimate. Customer speech is open-ended and corrupted by recognition errors: code can organize utterances and measure how often each one appears, but keyword matching alone cannot decide what they mean. A practical test: if a script produces a list of findings instead of counts, it has crossed the line.",
            "The limits are declared up front. The stored data has no turn timing, no interruption record and no hang-up cause, so a conclusion can say that the opening is weak, and never say why. And the platform’s own no-answer counter reads zero by design, because an unanswered lead goes back to the queue, so no-answer is measured from another source.",
          ],
        },
        {
          title: "From transcripts to findings",
          paragraphs: [
            "Filtering was needed for two reasons. Many calls never became a real conversation, and most of the text in a campaign was the agent repeating its own script, so sending everything to a model meant paying mostly for the same lines. Word-list shortcuts did not hold up either: matching customer speech against a list missed most removal requests.",
            "So Python scripts, built on regular expressions, filtered the transcripts in two layers before any model saw them. The first looked at transcript length. The second looked at how far the conversation got: the opening, the pitch, the closing question. The filtering improved as the work went on: an early cut by turn count alone was dropped once it turned out to skip calls the agent had ended itself, and the criteria were refined from there.",
            "What passed both filters went to an LLM, which analyzed it and returned candidate findings. I went through every one of them before anything reached the client: some at a glance, others in full, with the logs and not only the transcript. Where a lead or a removal had been missed, I added it after checking.",
            "The written method went further than the scripts. It directed the analysis to calls with a recorded outcome, calls where the closing question got an answer but no outcome followed, and the distinct things customers said. It called for checking that the data was complete, for writing definitions before the analysis, and for a bar on any finding: a verbatim quote, a cross-check against the recorded outcome, and a mark of whether it was measured or assumed, because the absence of a tool event is not proof the tool did not fire. These were written rules, not automated checks, and the metrics were grouped by who had to fix them.",
          ],
        },
        {
          title: "When the reply was right and the action was wrong",
          paragraphs: [
            "The review kept surfacing the same kind of failure: the agent recorded leads and removals no one had asked for, and missed some that customers did ask for. Both had existed in small numbers, then grew after a move to another company’s model. The case that grew most was the hardest to see: the spoken reply matched the conversation, and the action did not. A customer who did not want a follow-up heard “no problem, have a good day”, and was sent on as a lead without being told.",
            "That pointed at the decision to fire a tool, not at the conversation. I proposed to the engine team that the two be separated: one model runs the call, and a second, more accurate with tools, reads the context and decides whether a tool should fire. The team chose a related but different design: a check inside the tool itself, which can run a stronger model when the tool is called and stop an action the conversation does not support. It reduced the actions that should not have happened.",
            "A check inside a tool runs when the tool is called. A lead or a removal the agent did not send never reaches it, so the missed actions stayed with the review: I kept finding them in the calls and, once confirmed, added them myself.",
          ],
        },
        {
          title: "A morning with zero results",
          paragraphs: [
            "One morning a large campaign ran for hours, and the platform recorded zero results while the client’s sheet kept filling up. Everything looked broken at once: the agent, the tools, the engine. I narrowed it with a control group: another campaign on the same day, on the same engine, whose agent used the engine’s built-in tools. Its results were recorded. So the failure lived in the path of the custom tools. Someone else was responsible for that tool, so by the end of the day I sent them a short list of bugs ordered by severity, each with the call identifiers to reproduce it.",
            "The same day showed why a flag is not a finding. The analysis documented that most rows marked as callback requests did not match what the customer actually said. In that campaign’s data, removal requests had been marked correctly. That part matters most, because a missed removal is the one mistake a campaign cannot afford. The review had started before that morning, but that day shaped the version described here.",
          ],
        },
        {
          title: "Outcome",
          paragraphs: [
            "The review ran through the whole month: scripts first, LLM analysis of what remained, and every finding checked before it reached the client. When my time on the campaigns ended, every client went to the next person with a handoff document.",
          ],
        },
      ],
      takeaway:
        "A call that sounds right can still record the wrong thing. Check what the system did, not what the agent said, and know which failures a fix can actually see.",
    },
    {
      slug: "voice-agent-playbook",
      number: "D",
      category: "MY WORKING METHOD",
      title: "Measurements that lead to insights.",
      summary:
        "A private knowledge base of what I learned from testing voice agents: 17 topic classes and nearly 400 dated insights, each tagged by the evidence behind it, never deleted, only superseded.",
      status: "Personal and private, built for the voice-agent work",
      technologies: ["Markdown", "Git", "Claude Code", "Evals"],
      diagram: {
        label: "THE LIFE OF AN INSIGHT",
        steps: ["Observe", "Record", "Tag", "Supersede"],
        caption: "From an observation on a call to a tagged insight, with the evidence behind it",
      },
      role: "Author and maintainer.",
      sections: [
        {
          title: "What was needed",
          paragraphs: [
            "Insights from testing get lost. A principle without the measurement behind it gets re-derived on the next agent, argued about, and sometimes reversed by accident. The most-broken rule in voice prompts, how spoken lines are quoted for the agent in the prompt, is also the main reason agents sound robotic, and it kept being broken because nobody had written down what actually happened when it was.",
          ],
        },
        {
          title: "One core document, seventeen topics",
          paragraphs: [
            "The base is built as a skill for coding agents. One core document I wrote sets the policy: the language rules, the quoting rule, and the principle that the prompt is a set of principles the agent acts on, not a script it reads out. It defines six things every prompt has to make the agent understand: who it is and whether it called or was called, what it knows, what it offers, how it says it like a person, which details it collects, and how it runs a natural conversation. And it holds a pre-flight checklist, a quality gate before any improvement is declared, and a trace from a bad utterance back to the source that produced it: the fix goes in at the highest layer that explains it, and when the source is the engine, the platform that runs the calls, the prompt is left alone.",
            "Seventeen topic classes hold the insights: anchors, audio and speech recognition, campaign review, closing, discovery, the evidence gate, identity truth, knowledge, model configuration, openers, prompt craft, prompt versus code, register, system signals, tools, speech prosody and turn flow. In the hierarchy the topics beat the core: on every piece of work the coding agent reads the topic related to what is being solved and looks for a relevant insight. If there is one, it overrides what the core says; if there is none, it gets created when the problem is solved.",
            "Two examples from the core. The quoting rule: no example sentences in the prompt, neither on the side of what the customer says nor on the side of what the agent answers. Quoting the customer teaches the model string matching instead of a situation, and several example answers do not produce variety, they produce a wrong choice. What used to be an example is written as what has to get through to the customer, in my own words, and the wording stays the model’s. And the pace rule: one change, one call, one change. A pile of fixes with no call between them makes it impossible to attribute anything, and on one night three of the fixes themselves were the source of the next failure.",
          ],
        },
        {
          title: "What every insight must carry",
          paragraphs: [
            "Every insight carries the same fields: tag, model, context, observation, finding, implication and, when it replaces an older insight, what it supersedes. A dated insight beats a stated principle. An insight is never deleted or reworded; a reversal is a new record that points at the old one. Each insight has one home, and an insight measured on a different model is read as a hypothesis whatever its tag. Anything unclassifiable goes to an inbox, so that deciding where it belongs never delays writing it down. Later I made the tags stricter: a tag says what evidence there is, not how important the insight is, and “validated” means seen on a live call. Going back over older insights marked that way, I found many that had only been read in the engine’s code. They were reclassified, and the records themselves were left as written: an index says how each one is now read.",
          ],
        },
        {
          title: "One insight, as recorded",
          paragraphs: [
            "Tag: measured. Context: a support agent had to walk a caller through three checks at home, and read all three in one breath, as a list. Observation: the facts sat in the knowledge base as a list, so they were read as a list; moved into the prompt, the same failure came back from there; rewritten as a numbered sequence, the agent walked the steps as a script and asked the second check after the caller had already answered it. Finding: the form of a fact, not where it lives, decides whether it gets read aloud, and a numbered sequence turns knowledge into a script. Implication: facts are written in a form no sentence can be lifted from, a verb and a noun rather than a ready-made sentence, and the prompt says outright that they are what the agent knows, not what it says.",
          ],
        },
        {
          title: "Checked against what the platforms publish",
          paragraphs: [
            "I check the base against the guidance the leading voice-agent platforms publish, one topic at a time. Small models do the gathering, and they may only bring back exact quotes: a claim without a quote is thrown out. A strong model then compares every insight with the quotes and proposes changes, a model from a different family reviews those proposals, and I decide on each one. Before it starts, the base is tagged and frozen, so every proposed change is a diff against a known version, one that can be measured or reverted. A change I accept does not go in because a platform says it works better: it is tested on calls like any other insight. Some of the guidance already matched what had been measured anyway.",
          ],
        },
        {
          title: "Outcome",
          paragraphs: [
            "About half of the insights were seen on a live call, about a fifth were read in code only, about a sixth are still hypotheses, and twenty-one are corrections that reversed something I believed earlier. The corrections are the point. For example, the decision on which language to write the prompt in: it moved to English to save tokens, and came back to Hebrew when a whole campaign showed no difference in quality, because a prompt in Hebrew demonstrates the spoken language instead of describing it. The cost in tokens was measured and accepted, also because the prompt is cached anyway, so the difference did not justify English alone. Teaching the model how to speak the language won. The base is personal and private, and it was built for the voice-agent work: the core document was the first thing a coding agent read before touching a prompt, and a failed call was looked up by its topic before it was argued about. It is the working method behind the agents in the first case study and the campaign review in the third.",
          ],
        },
      ],
      takeaway:
        "A principle without a date and a measurement is an opinion. The value is in the corrections.",
    },
  ],
};

// Trailing slashes match the exported directory structure, so links resolve
// without a redirect hop and agree with the canonical URLs.
export const homePath = "/";
export const casePath = (slug: string) => `/work/${slug}/`;
export const cvPath = "/cv/";
// The PDF is written by scripts/build-cv.mjs after `next build`, which also
// copies it to the old address, /cv/ilay-genis-cv-en.pdf, so links already
// shared there still work.
export const cvFile = "/cv/ilay-genis-cv.pdf";
// Share images are written by scripts/build-og.mjs after `next build`, one per
// page: `page` is "home", "cv" or a project slug. They stay under /og/en/ so
// previews already shared keep their image.
export const ogFile = (page: string) =>
  page === "home" || page === "cv" ? `/og/en/${page}.png` : `/og/en/work/${page}.png`;
