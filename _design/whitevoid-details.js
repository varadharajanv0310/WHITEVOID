/* WHITEVOID — expandable card detail content.
   Keyed by slugified card heading; the page looks entries up at bind time. */
window.WV_DETAILS = (() => {
  const s = (label, body) => ({ label, body });

  const services = {
    'discovery-positioning': {
      kicker: 'Web development',
      summary: 'Before anything gets designed, we work out who you are selling to and what would actually persuade them. Most Dubai studio sites fail here, not in the visuals.',
      steps: [
        s('Kickoff call', 'Ninety minutes on your buyers, your best deals and the enquiries you keep losing.'),
        s('Competitor teardown', 'We go through the studios already outranking you and note what they say, show and charge.'),
        s('Buyer intent map', 'Every question a serious buyer asks between first search and first viewing, in order.'),
        s('Positioning statement', 'One paragraph on why a buyer picks you. Everything on the site has to serve it.'),
        s('Sitemap & page briefs', 'Which pages exist, what each one must prove, and which search it answers.'),
        s('Sign-off', 'You approve the plan in writing before we open a design file.')
      ]
    },
    'design-system-ui': {
      kicker: 'Web development',
      summary: 'A system, not a set of screens — so page twelve looks as considered as the homepage, and your team can add pages without breaking anything.',
      steps: [
        s('Art direction', 'Two directions, one chosen. Type pairing, palette and photographic tone.'),
        s('Type & spacing scale', 'Fixed sizes and rhythm so nothing is decided by eye later.'),
        s('Component set', 'Buttons, cards, listings, forms, navigation — every state drawn.'),
        s('Key page designs', 'Home, listing and contact designed in full, mobile first.'),
        s('Responsive review', 'Every layout checked at phone, tablet and desktop before build.'),
        s('Design handoff', 'The system documented so future pages follow it by default.')
      ]
    },
    'the-build': {
      kicker: 'Web development',
      summary: 'Hand-built pages with clean, indexable markup. No page-builder bloat, because that bloat is what makes sites slow and hard to rank.',
      steps: [
        s('Environment setup', 'Repository, staging URL and hosting configured on day one.'),
        s('Component build', 'The design system built once as real components, then reused.'),
        s('Page assembly', 'Pages composed from components and filled with approved copy.'),
        s('Semantic markup', 'Correct headings, schema and metadata so search engines can read it.'),
        s('Cross-browser QA', 'Safari, Chrome and real iOS and Android devices, not just a simulator.'),
        s('Staging review', 'You click through the whole site and leave comments before launch.'),
        s('Launch', 'DNS, redirects and analytics moved over with no downtime.')
      ]
    },
    'speed-core-web-vitals': {
      kicker: 'Web development',
      summary: 'Speed is a ranking factor and a conversion factor. A buyer on mobile data in a car park will not wait five seconds for your hero image.',
      steps: [
        s('Baseline measurement', 'Real-device timings recorded before we change anything.'),
        s('Image pipeline', 'Modern formats, correct sizes, lazy loading below the fold.'),
        s('Font strategy', 'Subset, preloaded and swap-safe so text never blocks paint.'),
        s('Script discipline', 'Third-party tags audited; anything that does not earn its weight goes.'),
        s('Layout stability', 'Reserved space for media so nothing jumps as the page loads.'),
        s('Vitals pass', 'LCP, CLS and INP inside Google thresholds, verified on a throttled connection.')
      ]
    },
    'conversion-architecture': {
      kicker: 'Web development',
      summary: 'Traffic that does not enquire is a cost. We place the asks where intent actually peaks, then check the numbers instead of guessing.',
      steps: [
        s('Intent mapping', 'Where on each page a buyer is ready to act — and where they are not.'),
        s('Primary action', 'One unmistakable next step per page. Competing buttons get cut.'),
        s('Form design', 'Shortest form that still qualifies. Every extra field costs enquiries.'),
        s('WhatsApp handoff', 'Instant chat for buyers who will never fill in a form.'),
        s('Tracking', 'Every enquiry attributed to the page and search that produced it.'),
        s('Iterate', 'Monthly review of drop-off points, then one change at a time.')
      ]
    },
    'cms-handover': {
      kicker: 'Web development',
      summary: 'You should not need to call a developer to change a price or add a listing. The handover is part of the build, not an upsell.',
      steps: [
        s('Content modelling', 'Listings, projects and team members structured as editable records.'),
        s('Editor setup', 'Fields labelled in plain language, with guard rails on layout.'),
        s('Roles & access', 'Who can publish, who can draft, who can only edit their own pages.'),
        s('Training session', 'A recorded walkthrough with your team, doing real edits.'),
        s('Documentation', 'Short written guide covering the twenty things you will actually do.'),
        s('Ownership transfer', 'Domain, hosting and code in your name. No lock-in, no exit fee.')
      ]
    },
    'care-plan-iteration': {
      kicker: 'Web development',
      summary: 'A site is not finished at launch. The care plan keeps it fast and secure, and spends a little time each month improving what the data says is weakest.',
      steps: [
        s('Monitoring', 'Uptime, speed and error alerts watched so you hear it from us first.'),
        s('Backups', 'Daily off-site backups with a tested restore, not just a checkbox.'),
        s('Updates & patches', 'Dependencies and security fixes applied on a schedule.'),
        s('Monthly review', 'What visitors did, where they dropped off, what we recommend next.'),
        s('One improvement', 'A single considered change each month rather than a redesign a year.'),
        s('Quarterly report', 'Performance and conversion trends over time, in plain language.')
      ]
    },

    'technical-audit': {
      kicker: 'Local SEO',
      summary: 'We fix the foundation before chasing keywords. Ranking work on a broken site is money spent on a wall that will not hold weight.',
      steps: [
        s('Crawl', 'Full site crawl to find what Google can and cannot reach.'),
        s('Index check', 'Which pages are indexed, which are duplicated, which are quietly excluded.'),
        s('Structure review', 'Headings, internal links and URL patterns rebuilt so authority flows.'),
        s('Schema', 'Local business, service and review markup added and validated.'),
        s('Speed fixes', 'The performance work that also happens to be a ranking factor.'),
        s('Fix log', 'Everything changed, dated, with the reason — so you can see the work.')
      ]
    },
    'keyword-market-research': {
      kicker: 'Local SEO',
      summary: 'Not the keywords a tool suggests — the phrases your buyers type, by district, budget and stage of the decision.',
      steps: [
        s('Seed list', 'Terms from your enquiries, your calls and your sales team.'),
        s('District expansion', 'Marina, Downtown, JVC, Business Bay and the rest, each with its own demand.'),
        s('Intent sorting', 'Research queries separated from ready-to-buy queries. They need different pages.'),
        s('Competitor gap', 'What your competitors rank for that you have no page for at all.'),
        s('Difficulty scoring', 'Where we can win in weeks versus where it takes months.'),
        s('Target map', 'Every priority term assigned to one page, with a baseline position recorded.')
      ]
    },
    'google-maps-domination': {
      kicker: 'Local SEO',
      summary: 'Three results sit above everything else on a phone, and roughly 80% of local clicks go to them. This is the highest-leverage work in local SEO.',
      steps: [
        s('Profile audit', 'Categories, service areas, hours, attributes and photos assessed against the top three.'),
        s('Category strategy', 'Primary and secondary categories chosen from what actually ranks in Dubai.'),
        s('Content build-out', 'Services, products, description and Q&A filled in properly.'),
        s('Citations & NAP', 'Name, address and phone made consistent across the directories Google reads.'),
        s('Weekly posts', 'Offers, listings and updates posted on a cadence Google rewards.'),
        s('Grid tracking', 'Rank measured across a map grid, not one address, so we see real coverage.'),
        s('Monthly tuning', 'Adjust based on which searches and districts moved.')
      ]
    },
    'on-page-content': {
      kicker: 'Local SEO',
      summary: 'Pages that answer the question the buyer just asked Google — written to rank, but written to be read by a person deciding where to spend millions.',
      steps: [
        s('Page briefs', 'One target search per page, plus what it has to prove to convert.'),
        s('Outline & angle', 'Structure agreed before drafting so revisions stay cheap.'),
        s('Draft', 'Written by a person who understands the market, not spun from a template.'),
        s('On-page optimisation', 'Titles, headings, internal links and schema applied.'),
        s('Your review', 'You approve every page before it goes live. Nothing publishes silently.'),
        s('Publish & measure', 'Live, submitted, then tracked against its target term.')
      ]
    },
    'review-growth-system': {
      kicker: 'Local SEO',
      summary: 'Reviews move map rankings and they close deals. Most studios have fewer than their competitors purely because nobody ever asks.',
      steps: [
        s('Baseline', 'Your current rating and volume against the studios above you.'),
        s('Trigger points', 'The exact moments in your process when a client is happiest.'),
        s('Automated requests', 'Message and link sent at those moments, no manual chasing.'),
        s('Templates', 'Short, human wording your clients will actually respond to.'),
        s('Response drafts', 'Replies to every review, including the difficult ones.'),
        s('Monthly report', 'New reviews, rating trend and the effect on map position.')
      ]
    },
    'ai-voice-search-visibility': {
      kicker: 'Local SEO',
      summary: 'More buyers ask an assistant before they open a browser. If your data is not structured for that, the answer names a competitor.',
      steps: [
        s('Answer audit', 'What ChatGPT, Gemini and Siri currently say when asked about your market.'),
        s('Entity setup', 'Your business described consistently everywhere models read from.'),
        s('Structured data', 'Schema written for machine answers, not just search snippets.'),
        s('Question content', 'Pages that answer spoken, conversational queries directly.'),
        s('Citation building', 'Presence in the sources these systems draw on.'),
        s('Re-test', 'The same questions asked monthly, with the answers logged.')
      ]
    },
    'monthly-growth-reports': {
      kicker: 'Reporting',
      summary: 'One page, plain language, every month. You should always be able to tell what your money did without decoding a dashboard.',
      steps: [
        s('Rankings', 'Position changes on your target terms, and across the map grid.'),
        s('Traffic', 'Sessions from search, split by district and by intent.'),
        s('Leads', 'Enquiries and calls, attributed to the page and search behind them.'),
        s('Site health', 'Speed, errors and anything that needs your decision.'),
        s('What we did', 'The work completed, dated, in one short list.'),
        s('What is next', 'Next month\'s priorities, and what we need from you.')
      ]
    },

    'website-design-build': {
      kicker: 'What we do',
      summary: 'A fast, credible site designed for Dubai buyers and built on a foundation that ranks. The build and the search work are planned together, so neither has to be redone.',
      steps: [
        s('Discovery', 'Buyers, competitors and the searches you need to own — agreed up front.'),
        s('Keyword-led sitemap', 'The page structure is decided by search demand, not by habit.'),
        s('Design system', 'Type, colour and components built once and reused across every page.'),
        s('Build', 'Hand-built, semantic and fast. Clean enough for search engines to read easily.'),
        s('SEO foundation', 'Schema, metadata and internal linking in place before launch, not after.'),
        s('Launch', 'Redirects, analytics and Search Console handled so no equity is lost.'),
        s('Handover', 'CMS training, documentation and full ownership of everything.')
      ]
    },
    'speed-conversion': {
      kicker: 'What we do',
      summary: 'Two problems with one cause: a page that is slow to arrive and unclear once it does. We fix both and measure both.',
      steps: [
        s('Baseline', 'Load times and conversion rate recorded before any changes.'),
        s('Weight reduction', 'Images, fonts and scripts cut back to what earns its place.'),
        s('Vitals pass', 'LCP, CLS and INP brought inside Google thresholds on real devices.'),
        s('Message clarity', 'Above the fold rewritten so the offer is obvious in three seconds.'),
        s('Action placement', 'Enquiry and WhatsApp put where intent actually peaks.'),
        s('Measure', 'Before-and-after on both speed and enquiry rate, reported monthly.')
      ]
    },
    'website-seo': {
      kicker: 'What we do',
      summary: 'On-page, technical and off-page work on the site itself — the half of local SEO that does not happen inside Google Business Profile.',
      steps: [
        s('Technical fixes', 'Crawling, indexing and structure repaired first.'),
        s('Keyword mapping', 'Every target term assigned to exactly one page.'),
        s('On-page work', 'Titles, headings, copy, internal links and schema.'),
        s('Content build', 'District and service pages written for demand we can prove exists.'),
        s('Off-page', 'Citations and relevant links earned, never bought in bulk.'),
        s('Track & adjust', 'Positions monitored monthly; effort moves to what is working.')
      ]
    }
  };

  const pricing = {
    'landing-page': {
      kicker: 'Web development · one-time',
      price: '$1,200',
      cadence: 'one-time',
      lede: 'One page, built to turn Dubai search traffic into booked viewings. The right choice when you have a single offer to sell and need it live in a fortnight.',
      blocks: [
        { h: 'Who this is for', p: 'Agents and studios with one clear offer — an off-plan launch, a single service, a campaign you are already paying to drive traffic to. If you need six pages, the Business Site is cheaper than buying this twice.' },
        { h: 'What decides the price', p: 'A landing page is fixed-scope work: one page, one round of structural revisions, one round of copy revisions. It is quoted flat because we have built enough of them to know the hours. There is no discovery phase to run long.' },
        { h: 'What is not included', p: 'Ongoing SEO, content beyond the one page, and CRM integration. Those live in the retainer plans. We will tell you on the call if you need them rather than after you have paid.' }
      ],
      includes: [
        'Single-page conversion build, mobile first',
        'Copy structure and on-page SEO basics',
        'Enquiry form plus WhatsApp handoff',
        'Analytics and conversion tracking wired up',
        'Two revision rounds, then launch',
        'Full ownership of domain, hosting and code'
      ],
      faq: [
        { q: 'How fast can it go live?', a: 'One to two weeks from the kickoff call, assuming content and feedback come back promptly.' },
        { q: 'Can it grow into a full site later?', a: 'Yes. It is built on the same design system, so the Business Site upgrade reuses everything rather than starting over.' }
      ]
    },
    'business-site': {
      kicker: 'Web development · one-time',
      price: '$2,900',
      cadence: 'one-time',
      lede: 'A full studio site with the technical foundation SEO actually needs. This is what most Dubai studios should buy, and it is priced to be the obvious middle choice.',
      blocks: [
        { h: 'Who this is for', p: 'Brokerages and interior studios that need listings, portfolio, team and service pages, and expect to rank for district searches. If you plan to add an SEO retainer within the year, start here — a landing page will not carry it.' },
        { h: 'What decides the price', p: 'Six pages, a custom design system rather than a template, a Core Web Vitals pass, and a CMS your team is trained on. Roughly two-thirds of the cost is the system and the technical foundation; the visible pages are the cheap part.' },
        { h: 'Why it is not billed hourly', p: 'Hourly billing rewards slow work. We scope the site, quote it flat, and absorb the risk if it takes longer than we expected. You know the number before you commit.' }
      ],
      includes: [
        'Up to 6 pages with a custom design system',
        'Listing and portfolio layouts',
        'Technical SEO and Core Web Vitals pass',
        'CMS your team can edit, plus training',
        'Speed tuned for Dubai mobile data',
        'Three revision rounds, then launch'
      ],
      faq: [
        { q: 'How long does it take?', a: 'Three to five weeks, depending on how quickly content and feedback arrive from your side.' },
        { q: 'What if we need a seventh page?', a: 'Extra pages are quoted individually and use the existing system, so they are inexpensive after launch.' }
      ]
    },
    'custom-build': {
      kicker: 'Web development · one-time',
      price: '$5,500',
      cadence: 'one-time',
      lede: 'For agencies running real inventory, two languages and a sales team. The starting point for custom work, not a ceiling.',
      blocks: [
        { h: 'Who this is for', p: 'Agencies with a live property or project database, a CRM their agents work out of, and buyers in both English and Arabic. If any of those three apply, the Business Site will fight you within a year.' },
        { h: 'What decides the price', p: 'Search and filtering, CRM integration and bilingual content each carry real engineering cost — data modelling, edge cases, testing. The figure shown covers a typical scope; anything unusual is quoted after the audit call rather than guessed at here.' },
        { h: 'How we keep it honest', p: 'Custom work is where agencies get overcharged. We scope in phases, quote each phase separately, and you can stop after any one of them with a working site.' }
      ],
      includes: [
        'Unlimited pages plus reusable templates',
        'Property or project search with filters',
        'CRM integration and lead routing',
        'Bilingual EN / AR content structure',
        'Analytics, dashboards and event tracking',
        'Phased delivery with a working site at each stage'
      ],
      faq: [
        { q: 'Is the price fixed?', a: 'The phase you approve is fixed. We do not start work on an unquoted phase.' },
        { q: 'Can you work with our existing CRM?', a: 'Usually yes. We check the API on the call before quoting, so there are no surprises.' }
      ]
    },

    'local-starter': {
      kicker: 'Local SEO · monthly',
      price: '$690',
      cadence: 'per month',
      lede: 'Get on the map in your own neighbourhood first. The smallest retainer that can still produce a measurable result rather than a report.',
      blocks: [
        { h: 'Who this is for', p: 'A single office covering one or two districts, with a site that already works. If your site is slow or unindexable, the audit call will say so — we will not bill a retainer that cannot move.' },
        { h: 'What decides the price', p: 'Ten target keywords, one Google Business Profile and one location. The cost is mostly hours: profile work, citation cleanup and review automation setup in month one, then maintenance and reporting.' },
        { h: 'What to expect, and when', p: 'Month one is foundation and rarely shows movement. Map position typically starts shifting in weeks four to eight. Competitive district terms take longer, and we will tell you which is which before you sign.' }
      ],
      includes: [
        'Google Business Profile optimisation',
        '10 Dubai keywords targeted and tracked',
        'Citation and NAP consistency cleanup',
        'Automated review requests',
        'Monthly growth report in plain language',
        'Results guarantee on agreed targets'
      ],
      faq: [
        { q: 'Is there a lock-in?', a: 'A three-month minimum, because nothing meaningful happens faster than that. After it, month to month.' },
        { q: 'What if I need more keywords?', a: 'Growth doubles the map coverage and triples the keyword count. Most studios move up within six months.' }
      ]
    },
    'growth': {
      kicker: 'Local SEO · monthly',
      price: '$1,290',
      cadence: 'per month',
      lede: 'The full five-system retainer, and the plan most studios start on. Enough coverage to compete for district searches rather than only your own street.',
      blocks: [
        { h: 'Who this is for', p: 'Studios that want enquiries from more than their immediate area, and are prepared to give it three to six months. This is the plan the guarantee was designed around.' },
        { h: 'What decides the price', p: 'Thirty keywords, competitor tracking, technical and off-page work, and two new content pages a month. Content is the largest line item — it is written by a person who understands the market, which is why it is not thirty pages for the same money.' },
        { h: 'Where the money goes', p: 'Roughly half is content and on-page work, a third is profile, citations and off-page, and the rest is tracking and reporting. You get that breakdown monthly, not as a black box.' }
      ],
      includes: [
        'Everything in Local Starter',
        '30 keywords plus competitor tracking',
        'Technical and off-page SEO',
        'Two new content pages a month',
        'AI and voice search visibility',
        'Monthly report and strategy call'
      ],
      faq: [
        { q: 'How long until I see results?', a: 'Map movement in four to eight weeks. Competitive district keywords in three to six months.' },
        { q: 'What does the guarantee cover?', a: 'Targets agreed with you before signing. Miss them and we keep working at no charge until we hit them.' }
      ]
    },
    'domination': {
      kicker: 'Local SEO · monthly',
      price: '$2,400',
      cadence: 'per month',
      lede: 'Own the map across every district you sell in. For agencies where search is already a main source of business and the goal is to close the door behind you.',
      blocks: [
        { h: 'Who this is for', p: 'Multi-district or multi-office agencies with competitors actively spending on SEO. If nobody in your market is investing, Growth will do the same job for less.' },
        { h: 'What decides the price', p: 'Unlimited keyword targets, six content pieces a month, coverage across several map locations and active link acquisition. Volume of content and the outreach hours behind links account for most of the increase over Growth.' },
        { h: 'How we prove it', p: 'Rank tracking across a geographic grid rather than a single address, so you can see coverage by district instead of one flattering number. Bi-weekly calls, not just a monthly PDF.' }
      ],
      includes: [
        'Everything in Growth',
        'Unlimited keyword targets',
        'Six content pieces a month',
        'Multi-location map coverage',
        'Link acquisition and digital PR',
        'Bi-weekly strategy calls'
      ],
      faq: [
        { q: 'Do you work with competitors in my area?', a: 'No. On this plan we take one client per district to avoid competing with ourselves.' },
        { q: 'Can you cover Abu Dhabi too?', a: 'Yes, wider UAE coverage is available on request and quoted on the call.' }
      ]
    },

    'launch': {
      kicker: 'Combined · monthly',
      price: '$1,450',
      cadence: 'per month',
      lede: 'Site build rolled into the retainer, so there is nothing to pay up front. The cheapest route from no web presence to ranking.',
      blocks: [
        { h: 'Who this is for', p: 'New studios, or established ones whose current site is beyond saving but who would rather not write a five-figure cheque before seeing results.' },
        { h: 'How the build is paid for', p: 'The landing page build is amortised across the retainer rather than billed separately. In exchange there is a twelve-month term — that is what makes it possible to hand you a site with no upfront cost.' },
        { h: 'Compared with buying separately', p: 'A landing page plus Local Starter bought individually costs more in year one and leaves you managing two relationships. Here it is one team, one report, one number.' }
      ],
      includes: [
        'Landing page build included, no upfront cost',
        'Google Business Profile optimisation',
        '10 keywords plus review automation',
        'Hosting, monitoring and updates',
        'Monthly growth report',
        'Results guarantee on agreed targets'
      ],
      faq: [
        { q: 'What happens at the end of the term?', a: 'The site is yours outright. You can stay month to month, upgrade, or leave with everything.' },
        { q: 'Can I upgrade mid-term?', a: 'Yes. The difference is prorated and the build work carries over.' }
      ]
    },
    'studio': {
      kicker: 'Combined · monthly',
      price: '$2,490',
      cadence: 'per month',
      lede: 'A full site and the Growth retainer, run by one team with one report. The best value on this page, and the plan we recommend most often.',
      blocks: [
        { h: 'Who this is for', p: 'Established studios that need both a credible site and real search coverage, and would rather not manage a designer, a developer and an SEO agency separately.' },
        { h: 'Why it costs less than buying both', p: 'The build and the search work share discovery, keyword research and reporting. Done separately you pay for all three twice, and the two teams argue about whose fault the numbers are.' },
        { h: 'What you actually get monthly', p: 'The Growth retainer in full, plus two content pages, conversion tweaks based on real behaviour, and a quarterly design sprint so the site improves instead of ageing.' }
      ],
      includes: [
        'Business site build included',
        'Everything in the SEO Growth plan',
        'Two content pages plus CRO tweaks monthly',
        'Quarterly redesign sprints',
        'Hosting, monitoring and care plan',
        'One monthly report covering site and search'
      ],
      faq: [
        { q: 'Is there a term?', a: 'Twelve months, because the build is included. After that, month to month.' },
        { q: 'Who owns the site?', a: 'You do, from launch. Domain, hosting and code are in your name.' }
      ]
    },
    'full-partner': {
      kicker: 'Combined · monthly',
      price: '$4,200',
      cadence: 'per month',
      lede: 'We become your in-house web and search team. For agencies where digital is the main channel and the work never really stops.',
      blocks: [
        { h: 'Who this is for', p: 'Agencies with continuous development needs, several districts to cover, and paid search running alongside organic. Cheaper than a single senior hire, and you get a team.' },
        { h: 'What decides the price', p: 'A dedicated strategist, ongoing development capacity, SEO Domination in full, and paid search management. It is priced against the cost of employing these roles, not against the other plans on this page.' },
        { h: 'How we work together', p: 'Weekly calls, a shared backlog you can see and reprioritise, and a named strategist who knows your market. You are not filing tickets into a queue.' }
      ],
      includes: [
        'Custom build plus ongoing development',
        'Everything in SEO Domination',
        'Dedicated strategist and weekly calls',
        'Paid search and retargeting management',
        'Shared, visible backlog you help prioritise',
        'Quarterly strategy review with your leadership'
      ],
      faq: [
        { q: 'Is development capacity capped?', a: 'It is a fixed number of hours a month, agreed up front and reported against. Unused hours roll over one month.' },
        { q: 'Do you handle ad spend?', a: 'We manage the campaigns; the spend is billed to you directly by the platform so there is no markup.' }
      ]
    }
  };

  return { services, pricing };
})();
