import {BriefingLocale} from '../../types/briefing';

export const EN_BRIEFING: BriefingLocale = {
  lang: 'en',
  htmlLang: 'en',
  pageTitle: 'SEBA Flight Academy · Wanfeng Hangzhou Partnership Brief',
  ui: {
    brandName: 'SEBA Flight Academy',
    navAriaLabel: 'Cooperation Topics Navigation',
    printAction: 'Print / Save PDF',
    topicPrefix: 'Topic',
    viewMore: 'Explore ↓',
    keyTakeawayLabel: 'Key Takeaway',
    componentsLabel: 'Core Program Components',
    languageSelectorLabel: 'Select Document Language',
    authorRoleLabel: 'Proposed By',
    authorName: 'Ko Seung-hee, Director of SEBA',
    partnerLabel: 'Strategic Partner',
    partnerName: 'Wanfeng Hangzhou',
    closingKicker: 'Closing Remarks · Strategic Direction',
    closingSignoffRole: 'Ko Seung-hee, Director',
    closingSignoffSub: 'SEBA Flight Academy · Wanfeng Hangzhou Proposal',
    footerDocTitle: 'Wanfeng Hangzhou Cooperation Brief',
    footerAuthor: 'Authored by Director Ko Seung-hee',
    footerPrint: 'Print Brief',
    footerTop: 'Back to Top',
  },
  hero: {
    kickerItems: ['Aviation Partnership Brief', 'SEBA Flight Academy × Wanfeng Hangzhou', '2026'],
    title: 'Four Strategic Aviation Cooperation Pillars: SEBA & Wanfeng Hangzhou',
    summary:
      'An executive brief detailing four core areas of collaboration: ICAO-standard flight training and career pathways linked with Hangzhou (Topic 01), territorial aircraft sales and fleet financing strategies (Topic 02), assembly plant feasibility against Hangzhou’s existing capacity plus UAM discussions (Topic 03), and flying club activation across 2,000 prospective pilots alongside 2-seat IFR trainer research (Topic 04).',
    imageSrc: '/src/assets/images/hero_seba_aviation_1795672752553.jpg',
    imageAlt: 'SEBA Flight Academy glass hangar and light training aircraft on tarmac',
    figureCaption: 'Fig. 01 — SEBA Flight Academy & Wanfeng Hangzhou Aviation Vision',
  },
  closingQuote:
    '“Our ICAO-compliant training standards and operational expertise are ready. Starting from student residency and 500-hour time-building career pathways in Hangzhou, extending to Korean dealership acquisition with centralized parts logistics and fleet financing, leveraging Hangzhou’s existing production plant while separating long-term UAM talks, and activating a 2,000-member flying club alongside 2-seat IFR trainers—we propose an execution plan grounded in real unit economics.”',
  topics: [
    {
      id: 'topic-01',
      number: '01',
      navLabel: 'Flight Training',
      category: 'Hangzhou-Linked Contract Flight Training',
      title: 'ICAO-Standard Flight Training & Student Residency Solutions',
      subtitle: 'Residency Clearance, 500-Hour Time Building & Airline Career Pathways',
      summary:
        'Our first area of cooperation with Wanfeng Hangzhou centers on contract flight training. Once student residency and visa logistics are resolved for dispatched cadets, every other phase—accommodation, Ground School, Flight Training, and pilot licensing—follows established International Civil Aviation Organization (ICAO) standards already proven across peer academies and is ready for immediate execution.',
      keyTakeaway:
        'Resolving local residency is the primary prerequisite. Second, establishing 500-hour Time Building partnerships and negotiating policy openings for Foreign First Officers (F/O) with Chinese carriers and regulators will structurally unlock sustained student enrollment demand.',
      imageSrc: '/src/assets/images/topic_flight_training_1795672753169.jpg',
      imageAlt: 'Modern aviation briefing hall with flight training device simulator and aeronautical charts',
      figureCaption: 'Fig. 02 — ICAO-Aligned Ground School, Simulator & Flight Line Environment',
      points: [
        {
          label: 'Student Residency Support (Priority 1)',
          detail:
            'Establishing visa, local housing registration, and administrative support via Wanfeng Hangzhou immediately activates the full training pipeline',
          highlight: true,
        },
        {
          label: 'Campus Accommodation & Living',
          detail:
            'Proven dormitory and cadet-life management standards adopted from established flight academies ensure stable daily training operations',
        },
        {
          label: 'Ground School & Flight Training',
          detail:
            'ICAO-compliant aeronautical Ground School curriculum paired with structured VFR/IFR practical flight instruction ready for immediate deployment',
        },
        {
          label: 'Pilot Licensing & Certification',
          detail:
            'Complete checkride and licensing pathway aligned with international civil aviation standards for reliable credential issuance',
        },
      ],
      addendum: {
        kicker: 'Cadet Demand Evidence · 2026 Academic Admissions Case',
        title: '100:1 Admissions Ratio at Korea Aerospace University Proves Global Pilot Demand',
        body: 'Strong latent demand for flight training is clearly validated in university admissions data. For the 2026 academic year, Korea Aerospace University received 1,000 high school applicants for just 10 early-admission seats out of its 40-seat quota—a 100:1 competition ratio. This proven demand must not be viewed through a South Korea-only lens, but across a wider global market spanning the Middle East, China, the United States, Southeast Asia, and Japan.',
        points: [
          {
            label: '2026 KAU Early Admission 100:1',
            detail:
              '1,000 applicants competed for 10 early-admission seats (out of 40 authorized slots), demonstrating intense demand for pilot career tracks',
            highlight: true,
          },
          {
            label: 'Multi-Region Global Market Scope',
            detail:
              'Expansion strategy extends beyond Korea to encompass cadets from the Middle East, China, the US, Southeast Asia, and Japan',
            highlight: true,
          },
          {
            label: 'Scalable Cadet Exchange Pipeline',
            detail:
              'Combining verified global demand with Hangzhou residency infrastructure enables a durable international cadet exchange pipeline',
          },
        ],
      },
      addenda: [
        {
          kicker: 'Annual Korean Training Volume · Overseas Expansion Capacity',
          title: 'From 500 Annual Trainees Today to 500–1,000 Pilots via Overseas Flight Lines',
          body: 'Including US-based PPL, IFR, CPL, and CFI programs, roughly 500 Korean students currently undergo flight training each year. Korea Aerospace University alone accounts for roughly 200 students, alongside 11 university flight departments—such as Hanseo, Cheongju, Far East, and Chodang—plus around 5 private flight schools. Because regulators authorize cadet quotas based on fleet size assuming ~1,000 flight hours per aircraft annually, adding sufficient overseas fleet capacity can scale output to 500–1,000 pilots per year.',
          points: [
            {
              label: '~200 Trainees from KAU Alone',
              detail:
                'Counting US-based PPL, IFR, CPL, and CFI training tracks, Korea Aerospace University students alone represent roughly 200 annual trainees',
            },
            {
              label: '500/Yr Across 11 Universities & 5 Schools',
              detail:
                'Combined with 11 university flight programs (Hanseo, Cheongju, Far East, Chodang, etc.) and ~5 private academies, annual Korean volume reaches ~500',
              highlight: true,
            },
            {
              label: '1,000 Hrs/Aircraft Regulatory Quota',
              detail:
                'Civil aviation authorities allocate student pilot training quotas based on fleet count benchmarked at ~1,000 flight hours per aircraft per year',
            },
            {
              label: '500–1,000 Pilots/Yr Overseas Potential',
              detail:
                'With qualified aircraft performance and overseas training capacity, annual cadet output can scale from 500 up to 1,000 pilots',
              highlight: true,
            },
          ],
        },
        {
          kicker: 'Priority 2 · Post-License 500-Hour Time Building & Airline Placement',
          title: '500-Hour Time Building Agreements & Foreign First Officer (F/O) Policy Talks',
          body: 'Beyond residency, the second critical challenge is post-licensing career progression. Agreements with aerial survey, cloud seeding, and light cargo operators are needed so graduates can accumulate up to 500 flight hours (Time Building). In parallel, persistent policy coordination with Chinese carriers and aviation authorities is essential to open recruitment for Foreign First Officers (F/O). Securing this institutional pathway from license to airline entry will organically drive cadet enrollment.',
          points: [
            {
              label: '500-Hour Time Building Partners',
              detail:
                'Establish operational agreements with aerial photography/survey, cloud seeding, and light cargo operators for structured 500-hour experience building',
              highlight: true,
            },
            {
              label: 'Foreign First Officer (F/O) Policy',
              detail:
                'Engage Chinese airlines and government authorities through formal cooperation to enable Foreign First Officer hiring pathways',
              highlight: true,
            },
            {
              label: 'Career-Linked Enrollment Growth',
              detail:
                'Institutionalizing the bridge from flight hours to airline placement creates a clear ROI that naturally expands incoming cadet demand',
            },
          ],
        },
      ],
    },
    {
      id: 'topic-02',
      number: '02',
      navLabel: 'Aircraft Sales',
      category: 'Territorial Rights & Korean Dealership Strategy',
      title: 'Regional Sales Territories & Securing the Korean Dealership',
      subtitle: 'Korean Dealer Appointment, 4-University Parts Depot & KRW 1.5B Fleet Financing',
      summary:
        'Aircraft sales operate under strictly defined regional territories split between Dealer and Agent tiers. A single license cannot cross borders—selling in the Philippines requires Philippine territory rights, and selling in India requires separate Indian rights. In South Korea, one Agent is already appointed, making a second Agent impractical; however, the Dealer tier remains vacant and available to pursue.',
      keyTakeaway:
        'Securing the open Korean Dealer tier requires meeting OEM revenue targets and physical facility standards (hangar/parts warehouse and office). Negotiations with headquarters must be calibrated to Korea’s total installed fleet of roughly 160 aircraft.',
      imageSrc: '/src/assets/images/topic_aircraft_sales_1795672753277.jpg',
      imageAlt: 'Modern composite light aircraft displayed inside an immaculate white gallery hangar',
      figureCaption: 'Fig. 03 — Territorial Dealership Structure & Korean General Aviation Sales',
      points: [
        {
          label: 'Exclusive Territory-Bound Rights',
          detail:
            'Sales authority is strictly partitioned by country/region; multi-country sales under one license are prohibited (Philippines and India require separate rights)',
        },
        {
          label: 'Open Korean Dealer Tier Opportunity',
          detail:
            'With one Korean Agent already active, adding another Agent is constrained—making the vacant Korean Dealer tier the prime entry path',
          highlight: true,
        },
        {
          label: 'Dealer Revenue & Facility Standards',
          detail:
            'Dealer status carries minimum sales quotas plus warehouse and office facility requirements requiring detailed review with OEM representatives',
        },
        {
          label: '160-Aircraft Market Calibration',
          detail:
            'HQ negotiations must account for Korea’s total active fleet of ~160 aircraft to align realistic volume commitments and operational terms',
          highlight: true,
        },
      ],
      addendum: {
        kicker: 'Distribution Network · 4-University Consortium & Single Parts Depot',
        title: 'Uniting 4 Core Aviation Universities with One Centralized Spare Parts Warehouse',
        body: 'To anchor the Korean sales network, grouping four major aviation universities—Far East University, Korea Aerospace University, Cheongju University, and Chodang University—into a single customer consortium creates steady baseline demand. Operating one shared spare parts depot backed by a minimal security deposit enables faster parts turnaround and substantially lower procurement costs under the core principle that expanding market scale lowers unit operating costs.',
        points: [
          {
            label: '4-University Customer Consortium',
            detail:
              'Unite Far East, Korea Aerospace, Cheongju, and Chodang Universities into a joint purchasing consortium for predictable aircraft and parts demand',
            highlight: true,
          },
          {
            label: 'Single Centralized Parts Warehouse',
            detail:
              'Operate one shared spare parts depot with minimal deposit requirements to accelerate delivery speed and reduce parts procurement costs',
            highlight: true,
          },
          {
            label: 'Scale-Driven Cost Reduction Policy',
            detail:
              'Advance a fleet-expansion policy centered on lowering per-aircraft MRO and parts operating expenses through consolidated market volume',
          },
        ],
      },
      addenda: [
        {
          kicker: 'Demand Acceleration · KRW 1.5B Aircraft Financing & Membership Models',
          title: 'Installments, Leasing, Asset Syndication & Club Memberships to Grow Diamond Fleet',
          body: 'At an estimated unit price of KRW 1.5 billion (~$1.1M), pairing aircraft sales with long-term installment financing, financial leasing, small-group in-kind asset syndication, and golf/resort-style flying club memberships will markedly widen buyer demand. Through these structures, affiliated overseas schools in Cebu, Mongolia, and Saipan can also be guided to transition long-term toward Diamond Aircraft fleets or in-kind co-investment.',
          points: [
            {
              label: 'Long-Term Installment Plans',
              detail:
                'Structured multi-year installment financing to ease upfront capital outlays for flight academies, corporate buyers, and private owners',
              highlight: true,
            },
            {
              label: 'Aviation Financial Leasing',
              detail:
                'Dedicated aircraft lease structures lowering initial capital barriers while preserving fleet utilization and upgrade flexibility',
              highlight: true,
            },
            {
              label: 'Small-Group In-Kind Co-Investment',
              detail:
                'Form small investor syndicates for direct aircraft ownership, guiding partner schools in Cebu, Mongolia, and Saipan toward Diamond fleet adoption',
            },
            {
              label: 'Flying Club Resort-Style Membership',
              detail:
                'Resort/golf-style membership investment granting members guaranteed annual flight hours for personal piloting or passenger travel',
            },
          ],
        },
      ],
    },
    {
      id: 'topic-03',
      number: '03',
      navLabel: 'Assembly & UAM',
      category: 'Manufacturing Plant Feasibility & UAM Strategy',
      title: 'Why a Korean Assembly Plant Fails BEP & Leveraging Hangzhou',
      subtitle: 'Hangzhou 100+ Unit Capacity, Korean BEP Mismatch & Separate UAM Talks',
      summary:
        'Regarding aircraft and UAM final assembly plants, Hangzhou already operates an active manufacturing facility capable of producing over 100 aircraft annually. Even if a local assembly plant were built in Korea, territory restrictions would limit sales strictly to the ~160-aircraft domestic Korean market—barring exports to Indonesia or India—resulting in severe overinvestment that cannot reach Break-Even Point (BEP).',
      keyTakeaway:
        'Building a duplicate assembly plant in Korea makes no economic sense given Hangzhou’s 100+ unit capacity. Acquiring pure distribution royalties in larger markets—such as India’s 350-aircraft market (~30 sales/yr) at roughly EUR 25 million (~KRW 36B) regardless of plant size—offers a far more viable model.',
      imageSrc: '/src/assets/images/topic_uam_assembly_1795672753919.jpg',
      imageAlt: 'Cleanroom aerospace assembly bay featuring composite UAM and light aircraft airframes',
      figureCaption: 'Fig. 04 — Hangzhou Existing Production Facility (100+ Units/Yr) & Airframe Line',
      points: [
        {
          label: 'Hangzhou’s 100+ Annual Production Capacity',
          detail:
            'Hangzhou already possesses a fully operational manufacturing plant capable of assembling and delivering 100+ aircraft per year',
          highlight: true,
        },
        {
          label: 'Korean Plant & Territory Restriction Conflict',
          detail:
            'Aircraft assembled in Korea could only be sold within Korea’s ~160-unit market—not exported to Indonesia or India—causing structural capex conflict',
        },
        {
          label: 'Negative Break-Even Point (BEP)',
          detail:
            'Duplicating assembly infrastructure in Korea while Hangzhou is active is economically disproportionate and fails to reach Break-Even Point',
          highlight: true,
        },
        {
          label: 'India (350-Unit) Distribution Royalty Benchmark',
          detail:
            'India represents a 350-unit market (~30 units/yr potential) where a ~EUR 25M (~KRW 36B) pure sales royalty secures market rights independent of plant footprint',
        },
      ],
      addendum: {
        kicker: 'Separate Review · UAM (Urban Air Mobility) Sales & Assembly Alignment',
        title: 'UAM Requires a 3+ Year Horizon and Separate HQ Negotiations Beyond Sales Rights',
        body: 'UAM (Urban Air Mobility / eVTOL) must be evaluated separately from conventional aircraft assembly. Because UAM airframes and type certification require 3+ years to reach commercial maturity, dealer and agent territories remain largely unallocated today. While contracts will follow regional and tier principles, assembly/production rights differ fundamentally from sales distribution rights and require ongoing working-level alignment with OEM headquarters.',
        points: [
          {
            label: '3+ Year Development & Certification Horizon',
            detail:
              'UAM platforms require over three years to finalize airframe engineering and certification before full production terms can be settled',
          },
          {
            label: 'Early-Stage Market · Unallocated Rights',
            detail:
              'Most UAM dealer and agent territories remain unassigned, creating room for proactive working-level discussions with relevant OEM divisions',
            highlight: true,
          },
          {
            label: 'Separating Sales vs. Assembly Contracts',
            detail:
              'Regional tier rules apply to distribution, but manufacturing and assembly rights require an independent, continuous HQ negotiation track',
            highlight: true,
          },
        ],
      },
    },
    {
      id: 'topic-04',
      number: '04',
      navLabel: 'Flying Club',
      category: 'Other Cooperation · Flying Club & Light IFR Research',
      title: 'Activating a 2,000-Pilot Flying Club Market & 2-Seat IFR Research',
      subtitle: 'Targeting 2,000 Affluent Prospective Flyers & Bristell B23 IFR Trainer Study',
      summary:
        'Our fourth pillar focuses on flying club operations in South Korea. Three distinct groups form the addressable pool: licensed pilots from the pandemic era who entered general corporations after missing airline hiring windows; aspiring aviators who have always dreamed of flying but never took the controls; and retired airline pilots. Across these three segments, approximately 2,000 individuals around age 40 possess the financial capacity to fly and join a club.',
      keyTakeaway:
        'Strengthening flying club cross-country exchanges, memberships, and supportive policies drives sustained flight activity—creating continuous demand for aircraft and spare parts that keeps the entire general aviation ecosystem vibrant.',
      imageSrc: '/src/assets/images/topic_flight_club_1795672754679.jpg',
      imageAlt: 'Flying club glass lounge terrace overlooking two light touring planes on a lakeside airfield',
      figureCaption: 'Fig. 05 — Flying Club Community Hub Serving ~2,000 Prospective Aviators',
      points: [
        {
          label: 'Pandemic-Era Licensed Professionals',
          detail:
            'Pilots who earned flight licenses during COVID-19 and joined general corporate roles after missing airline recruitment cycles',
        },
        {
          label: 'Aspiring First-Time Aviators',
          detail:
            'Professionals with a lifelong passion for aviation who have never had direct access to piloting light aircraft',
        },
        {
          label: 'Retired Pilots & Affluent 40s Pool (~2,000)',
          detail:
            'Including retired pilots, roughly 2,000 financially established individuals around age 40 represent actionable club membership demand',
          highlight: true,
        },
        {
          label: 'Club Activity Driving Fleet & Parts Demand',
          detail:
            'Expanding club cross-country flights, events, and memberships sustains ongoing aircraft utilization and continuous spare parts turnover',
          highlight: true,
        },
      ],
      addendum: {
        kicker: 'Director’s Final Proposal · 2-Seat IFR Trainer & Ground Radar ATC Study',
        title: '2-Seat IFR Trainers (Bristell B23), Ground Telemetry & Collaborative DA40 Portfolio Review',
        body: 'As a closing proposal, we recommend researching IFR certification for 2-seat light trainers. Certifying a 2-seat aircraft for IFR operations significantly lowers its selling price. Where instructor observation or evaluation is needed, deploying a real-time Ground Radar ATC & Flight Telemetry screen—monitoring radio comms, ATC clearances, and aircraft telemetry live from the ground—reduces the necessity for 4-seat trainers, allowing a DA20-class IFR 2-seater to achieve strong price competitiveness. While the Czech-built Bristell B23 (~40 IFR-certified units in ROK Air Force service) offers an established precedent, from Diamond Aircraft’s perspective this could moderate demand for the DA40; accordingly, thoughtful joint research, careful evaluation, and close cooperation are needed to align both product lines.',
        points: [
          {
            label: 'Lower Selling Price via 2-Seat IFR',
            detail:
              'IFR certification on a 2-seat aircraft significantly lowers its selling price, strengthening competitiveness for DA20-class trainers',
            highlight: true,
          },
          {
            label: 'Real-Time Ground Radar ATC & Telemetry',
            detail:
              'Live ground monitoring of ATC audio, radar tracks, and aircraft telemetry provides full oversight without requiring a 4-seat cabin',
          },
          {
            label: 'B23 Precedent & DA40 Portfolio Alignment',
            detail:
              'Informed by ~40 Bristell B23 units in ROK Air Force service, while pursuing careful joint research and cooperation with Diamond Aircraft regarding DA40 demand',
            highlight: true,
          },
        ],
      },
    },
  ],
};
