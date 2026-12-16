---
title: 'The Claude Marketing Team'
label: 'MARKETING'
headline: 'How to Turn Claude Into Your AI Marketing Team'
seoTitle: 'Claude Marketing Skills: Build Your AI Marketing Team | Soinix'
description: 'Learn how to turn Claude into your AI marketing team with specialized marketing skills for research, strategy, copywriting, lead generation and conversion optimization.'
cardDescription: 'Turn Claude into a team of marketing specialists that can help you research your market, improve your offers, create campaigns and optimize conversions.'
standfirst: |
  Imagine having a team of marketing specialists available whenever you need to research a market, refine an offer, write copy, plan a campaign or improve your website.

  With this collection of marketing skills, you can give Claude specialized frameworks to help you with each of these tasks.

  This guide walks you through the setup and practical ways to put these skills to work in your business.
readingTime: 8
readCtaLabel: 'Read the guide'
repo: https://github.com/coreyhaines31/marketingskills
repoLabel: 'github.com/coreyhaines31/marketingskills'
closingDownload: true
date: '2026-12-16'
status: published
featured: false
noindex: false
resourceType: guide
categories:
  - marketing
  - claude
audiences:
  - founders
  - marketers
  - growth-teams
level: beginner
series: 'AI Resource Series / Vol. 02'
coverItems:
  - 'Market research'
  - 'Offer strategy'
  - 'Copywriting'
  - 'Conversion'
  - 'Lead generation'
tags:
  - Claude
  - Claude Code
  - Claude skills
  - Marketing skills
  - AI marketing
  - Marketing Council
assets:
  - id: guide-pdf
    title: 'The Claude Marketing Team (PDF)'
    access: public
    url: 'https://drive.google.com/uc?export=download&id=1LDwzDs5KQDFU0d74zbfPewJJsRqqI6CW'
    format: PDF
    ctaLabel: 'Download the free guide'
    emailDelivery: true
    emailSubject: 'Your copy of The Claude Marketing Team'
    emailIntro: 'Here is your copy of The Claude Marketing Team, the Soinix guide to turning Claude into a team of marketing specialists.'
blocks:
  - type: section
    id: install
    eyebrow: 'Step 1'
    heading: 'Install the marketing skills'
    body: |
      Corey Haines' [Marketing Skills repository](https://github.com/coreyhaines31/marketingskills) gives Claude specialized frameworks for marketing strategy, research, copywriting, conversion optimization and campaign development.

      ### Option A: Install in Claude Code

      With Claude Code and Node.js/npm installed, open your project's terminal and run the command below.
  - type: code
    commands:
      - label: 'Terminal'
        language: bash
        code: 'npx skills add coreyhaines31/marketingskills --all'
  - type: section
    body: 'Alternatively, install the marketplace plugin by running these commands inside Claude Code:'
  - type: code
    commands:
      - label: 'Claude Code'
        language: text
        code: |
          /plugin marketplace add coreyhaines31/marketingskills
          /plugin install marketing-skills
  - type: callout
    tone: warning
    heading: 'Before you install'
    body: 'Review the repository and the installation permissions before proceeding.'
  - type: steps
    heading: 'Option B: Install in Claude on the web'
    items:
      - 'Open the repository''s [Releases page](https://github.com/coreyhaines31/marketingskills/releases).'
      - 'Download the individual Claude web skill ZIP files.'
      - 'Open Claude''s **Plugins** or **Customize → Skills** section.'
      - 'Upload and enable the individual skills, subject to your account''s available features.'
      - 'Ask Claude to confirm which marketing skills it can access.'
  - type: callout
    tone: note
    heading: 'Upload individual skills only'
    body: 'Do not upload the entire GitHub source ZIP as an individual skill.'
  - type: prompt
    heading: 'Verification prompt'
    prompt: 'List the marketing skills available in this workspace. Tell me which ones you can actually access, then select the best skill for improving my landing page.'
  - type: section
    id: business-context
    eyebrow: 'Step 2'
    heading: 'Give Claude context about your business'
    body: |
      Before using the marketing skills, provide Claude with information about your business, including:

      - Your products or services.
      - Your ideal customers.
      - Your pricing and positioning.
      - Your competitors.
      - Your marketing objectives.
      - Your brand voice.
      - Your existing website and marketing materials.
  - type: prompt
    heading: 'Copy-and-paste prompt'
    prompt: 'Use the product-marketing skill to interview me about my business, one question at a time. Cover my offer, ideal customers, positioning, competitors, customer objections, approved proof, brand voice, goals and budget. Turn my answers into a reusable marketing context document that your marketing specialists can reference.'
  - type: callout
    tone: tip
    heading: 'Where your context lives'
    body: 'For Claude Code, the repository uses `.agents/product-marketing.md` as its shared business context location. Claude web users can maintain approved business context inside their project.'
  - type: section
    id: specialists
    eyebrow: 'Step 3'
    heading: 'Meet your marketing specialists'
    body: |
      The skills fall into seven functional groups. Each one acts like a specialist you can bring in for a specific job.
  - type: table
    columns:
      - 'Specialist'
      - 'What it helps you do'
      - 'Skills'
    rows:
      - cells:
          - 'Market and customer research'
          - 'Understand your customers, buying motivations, competitors and market opportunities.'
          - '`customer-research`, `competitor-profiling`, `product-marketing`'
      - cells:
          - 'Offer and pricing strategy'
          - 'Improve your positioning, evaluate pricing and develop stronger offers.'
          - '`offers`, `pricing`, `marketing-psychology`'
      - cells:
          - 'Copywriting and content'
          - 'Develop landing page copy, educational content, social media posts and email campaigns.'
          - '`copywriting`, `content-strategy`, `social`, `emails`'
      - cells:
          - 'Conversion optimization'
          - 'Identify website friction points and develop experiments to improve conversions.'
          - '`cro`, `ab-testing`'
      - cells:
          - 'SEO and AI search visibility'
          - 'Improve your visibility across traditional search engines and AI-powered search.'
          - '`seo-audit`, `ai-seo`, `site-architecture`, `schema`'
      - cells:
          - 'Lead generation and advertising'
          - 'Research prospects, develop outreach campaigns and prepare advertising strategies.'
          - '`prospecting`, `cold-email`, `ads`, `ad-creative`'
      - cells:
          - 'Marketing strategy'
          - 'Develop coordinated strategies and repeatable marketing workflows.'
          - '`marketing-plan`, `marketing-council`, `marketing-loops`'
  - type: callout
    tone: note
    heading: 'Complete skills library'
    body: '**[Browse every available skill on GitHub →](https://github.com/coreyhaines31/marketingskills#available-skills)** Skill availability may vary depending on the installed version.'
  - type: section
    id: prompts
    eyebrow: 'Step 4'
    heading: 'Five practical prompts to get started'
    body: 'Copy any prompt below into Claude once your business context is in place.'
  - type: prompt
    heading: 'Find your ideal customers'
    prompt: 'Use customer-research and product-marketing to analyze my business context. Identify the most promising customer segments, their buying motivations, common objections and opportunities to differentiate our offer.'
  - type: prompt
    heading: 'Develop a stronger offer'
    prompt: 'Use offers and pricing to evaluate my current offer. Recommend three testable ways to improve its positioning, perceived value and packaging. Explain the reasoning and trade-offs behind each recommendation.'
  - type: prompt
    heading: 'Improve your website copy'
    prompt: 'Use copywriting and copy-editing to rewrite my landing page for my ideal customer. Develop a compelling headline, clear value proposition, benefit-driven messaging and a strong call to action. Use only approved claims and evidence.'
  - type: prompt
    heading: 'Optimize your website conversions'
    prompt: 'Use cro and ab-testing to review my landing page and any supplied analytics. Identify the biggest conversion barriers, prioritize potential improvements and develop a measurable testing plan.'
  - type: prompt
    heading: 'Build a lead generation campaign'
    prompt: 'Use prospecting, cold-email and content-strategy to build a lead generation campaign for my ideal B2B audience. Identify qualification criteria, educational content opportunities, a lead magnet and personalized outreach messages. Leave all sending and publishing for my approval.'
  - type: download
    asset: guide-pdf
  - type: section
    id: marketing-council
    eyebrow: 'Step 5'
    heading: 'Use the Marketing Council'
    body: |
      One of the most interesting features of this collection is the Marketing Council.

      Instead of approaching a business problem from a single perspective, Claude can evaluate it using the published frameworks of experienced marketers. Examples include:

      - **Alex Hormozi:** offer development and perceived value.
      - **David Ogilvy:** advertising and persuasive copy.
      - **Seth Godin:** differentiation and audience positioning.
      - **April Dunford:** competitive positioning.

      The council helps you compare strategic recommendations, challenge assumptions and decide what to prioritize.

      **[View the Marketing Council skill on GitHub →](https://github.com/coreyhaines31/marketingskills/tree/main/skills/marketing-council)**
  - type: prompt
    heading: 'Copy-and-paste prompt'
    prompt: 'Run a simulated Marketing Council using my business context. Evaluate my current offer, positioning and customer acquisition strategy through 3–5 relevant marketing frameworks. Include a dissenting perspective, explain where the recommendations disagree and give me three actionable priorities. Identify which marketing skills can help me implement each recommendation.'
  - type: callout
    tone: note
    heading: 'A simulation, not an endorsement'
    body: 'The council simulates publicly documented marketing frameworks. It does not involve actual participation or endorsement from these individuals.'
  - type: steps
    id: weekly-workflow
    eyebrow: 'Step 6'
    heading: 'Build your weekly marketing workflow'
    body: 'A simple five-day rhythm keeps research, creation and review in balance.'
    items:
      - '**Monday:** Research customer needs and market opportunities.'
      - '**Tuesday:** Refine the offer, positioning and campaign strategy.'
      - '**Wednesday:** Develop content, landing pages and outreach materials.'
      - '**Thursday:** Review claims, messaging, compliance and campaign assets before publishing.'
      - '**Friday:** Analyze performance and identify improvements.'
  - type: prompt
    heading: 'Workflow prompt'
    prompt: 'Using my approved business context, build a weekly marketing workflow. For every task, identify the appropriate marketing skill, required inputs, expected deliverable and success metric. Include approval checkpoints before publishing content, sending messages or spending money.'
  - type: checklist
    id: checklist
    eyebrow: 'Step 7'
    heading: 'Implementation checklist'
    items:
      - 'Install the marketing skills.'
      - 'Confirm Claude can access them.'
      - 'Create your business context document.'
      - 'Identify one marketing objective.'
      - 'Run the relevant marketing specialist.'
      - 'Use the Marketing Council to evaluate your strategy.'
      - 'Implement approved recommendations and measure performance.'
  - type: callout
    tone: note
    heading: 'License and costs'
    body: 'The repository is MIT-licensed, but Claude usage and external integrations may involve costs. Installing the skills does not automatically connect business accounts, execute campaigns or guarantee results.'
closing: |
  **Build smarter. Grow with intention.**

  At [Soinix](https://soinix.com), we explore how modern technology, AI systems and distribution strategies can help B2B businesses and financial firms operate more effectively and unlock new growth opportunities.
disclaimer: 'The Marketing Skills collection was created by Corey Haines and contributors, who are its original developers. Soinix is not affiliated with or endorsed by the developers, Anthropic or the marketers whose published frameworks the Marketing Council references. Refer to the [official repository](https://github.com/coreyhaines31/marketingskills) for the latest skills and installation steps.'
---
