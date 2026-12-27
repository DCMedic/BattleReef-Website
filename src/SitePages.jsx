import Github from './GithubIcon.jsx'
import {
  ArrowLeft, ArrowRight, Bot, Building2, FlaskConical,
  ShieldCheck, Waves, Mail, Waypoints, Smartphone
} from 'lucide-react'
import { SiteHeader, SiteFooter } from './SiteChrome.jsx'
import { ProductFamily, DevelopmentStatus } from './ProductDevelopment.jsx'

const pageData = {
  '/brmc': {
    eyebrow: 'Flagship platform',
    title: 'BattleReef Marine Controller',
    dek: 'Our secure, event-driven marine automation platform is advancing through software implementation and development of consumer, industrial and enterprise controller concepts.',
    icon: Bot,
    sections: [
      ['A control platform built around evidence', 'BRMC is designed to move beyond simple remote switching. The platform combines telemetry, device control, automation, schedules, alerts, and operator workflows while preserving enough evidence to understand what the system commanded, what a device reported, and what the physical environment actually did.'],
      ['Event-driven architecture', 'MQTT-based device messaging, a FastAPI control plane, PostgreSQL and TimescaleDB telemetry persistence, and a React operator interface create a modular architecture that can evolve without tying every subsystem to a single vendor or protocol.'],
      ['Trustworthy device control', 'Current engineering emphasizes authenticated device identity, mutually authenticated transport, role-based operator access, append-only audit history, telemetry plausibility checks, device-health scoring, and independent physical verification for safety-relevant state.'],
      ['Designed for growth', 'The architecture is intended to support increasingly complex automation, distributed edge nodes, resilient local behavior, forecasting, anomaly detection, and research-grade telemetry without requiring a wholesale redesign of the platform.']
    ],
    callouts: [['API & control plane','FastAPI'],['Telemetry','PostgreSQL + TimescaleDB'],['Messaging','MQTT + mTLS'],['Operator UI','React']],
    links: [['Explore controller concepts','#product-family'],['View BRMC on GitHub','https://github.com/DCMedic/BattleReef-Marine-Controller']]
  },
  '/mobile-support': {
    eyebrow: 'BattleReef Mobile · Beta 0.9.1', title: 'Mobile support', icon: Smartphone,
    dek: 'Get help with your aquarium records, reminders and backups. If something goes wrong, keep the app installed and preserve your original files.',
    links: [['Report a beta issue','mailto:contact@battlereef.com?subject=BattleReef%20Mobile%200.9.1%20feedback&body=Device%20and%20OS%3A%20%0ABuild%3A%20%0ASteps%3A%20%0AExpected%3A%20%0AObserved%3A%20%0AImpact%3A%20'],['Mobile privacy','/mobile-privacy']],
    callouts: [['Version','0.9.1 · Build 2'],['Access','Internal testing'],['Records','On this device'],['Hardware','No equipment control']],
    sections: [
      ['Before you change devices','In More, export a BattleReef backup for each aquarium. Store the files privately. A CSV contains water tests only. Check for missing images and verify a restore before removing the app or clearing storage.'],
      ['Restore a backup','Open More and choose Restore BattleReef backup. Select the original JSON file, check the tank name, counts and photo warnings, then restore as a new aquarium. Compare the result with the original. Check reminder schedules separately.'],
      ['A reminder did not arrive','Check the active aquarium, due date, notification permission and device Focus settings. Use a separate timer for critical care. This beta cannot operate pumps, heaters or dosing equipment.'],
      ['Report a problem privately','Email contact@battlereef.com with the app build, device, OS version, steps, expected result and what happened. Mention any data loss or accessibility barrier. Use sample records and redact screenshots. Never attach full backups, private photos, passwords or sign-in codes.']
    ]
  },
  '/mobile-privacy': {
    eyebrow: 'BattleReef Mobile · Beta 0.9.1', title: 'Mobile privacy', icon: ShieldCheck,
    dek: 'Your aquarium records stay on your device during normal use. You decide when to export a copy or contact us for help.',
    links: [['Ask about privacy','mailto:contact@battlereef.com?subject=BattleReef%20Mobile%20privacy'],['Mobile support','/mobile-support']],
    callouts: [['Updated','December 27, 2026'],['Account','None required'],['Ads','None'],['BattleReef sync','Off']],
    sections: [
      ['What the app stores','BattleReef Mobile saves aquarium profiles, water tests, targets, tasks, inventory, observations, photos and related dates locally. It uses these records for trends and reminders. This beta has no BattleReef cloud sync, advertising or cross-app tracking.'],
      ['Photos and reminders','The app asks to use your camera or photo library when you add a photo. It uses notification permission for local reminders. You can change permissions in device settings. A reminder may appear on your lock screen.'],
      ['Backups and sharing','Exported files can include readable notes and images. Your chosen sharing destination and device backup provider may keep separate copies under their own policies. Platform diagnostics and beta feedback are subject to your device and testing settings.'],
      ['Keeping and deleting data','Local records remain until removed or app storage is erased. Removing the app can permanently erase records. Keep a verified backup first if you need them. Delete exported files and cloud copies separately.'],
      ['Contact and feedback','If you email us, we receive your address and the details you choose to include. We use them to respond and investigate the issue. Contact BattleReef at contact@battlereef.com to ask about access or deletion of support correspondence. Do not send aquarium backups.']
    ]
  },
  '/mobile': {
    eyebrow: 'Aquarium management', title: 'BattleReef Mobile',
    dek: 'An offline-first aquarium management app for iOS and Android, designed to make consistent care and recordkeeping accessible without connecting external equipment.', icon: Smartphone,
    sections: [
      ['Beta candidate 0.9.1','Build 2 is in internal validation. We have compiled the app for iPhone and iPad simulators and built an Android test package. Physical device testing and store distribution are still ahead. The beta is not publicly available.'],
      ['Care records wherever you are','The local-first foundation includes aquarium profiles, manual water-parameter logging, maintenance tasks and completion tracking. The beta documentation also describes local records, photo history, reminders and backup/restore. Core operation is designed to work without a cloud account.'],
      ['Useful first, intelligent over time','The product direction is to build dependable care records before advanced analytics. Planned Basic and Pro tiers distinguish core recordkeeping from deeper analysis, with further insights and reporting subject to validation and release gates.'],
      ['A clear hardware boundary','The initial application does not discover, pair with, command or control aquarium equipment. Future BRMC integration and Matter compatibility are planned only after the controller enters active production, with explicit authorization and controller-side safety policy.'],
      ['Privacy and distribution','The beta is designed around on-device data and no advertising or tracking. Privacy disclosures, platform permissions, accessibility, native signing, store review and beta feedback are release requirements.']
    ],
    callouts: [['Current candidate','0.9.1 beta'],['Target platforms','iOS + Android'],['Data model','Local-first'],['External hardware','No direct control']],
    links: [['Mobile support','/mobile-support'],['Mobile privacy','/mobile-privacy'],['View Mobile development','https://github.com/DCMedic/BattleReef-Mobile']]
  },
  '/marine-automation': {
    eyebrow: 'Marine automation', title: 'Engineering the whole aquatic system',
    dek: 'BattleReef treats sensors, pumps, lighting, life-support equipment, networks, software, and operators as one cyber-physical system.', icon: Waves,
    sections: [
      ['Continuous environmental awareness','Water temperature, pH, salinity, level, flow, and other measurements become continuous operational telemetry rather than isolated readings. That shared data layer supports automation, troubleshooting, historical analysis, and research.'],
      ['Coordinated equipment control','Return pumps, heaters, feeders, lighting, wavemakers, top-off systems, valves, and other equipment can be coordinated through schedules, rules, state machines, and event-driven workflows instead of disconnected timers and proprietary controllers.'],
      ['Resilient operations','Marine systems must behave predictably when a sensor fails, a network disappears, or a service becomes unavailable. BattleReef designs explicit fallback states, local edge behavior, alerting, and operator visibility into degraded modes.'],
      ['Maintainable by design','Open interfaces, modular services, documented events, and inspectable telemetry make the system easier to extend, diagnose, and maintain over its lifecycle.']
    ],
    callouts: [['Sense','Continuous telemetry'],['Decide','Rules + automation'],['Act','Coordinated control'],['Verify','Physical outcomes']]
  },
  '/research': {
    eyebrow: 'Research & engineering', title: 'From marine automation to marine intelligence',
    dek: 'A durable telemetry foundation creates the conditions for forecasting, anomaly detection, reproducible experimentation, and better operational decisions.', icon: FlaskConical,
    sections: [
      ['Research-ready telemetry','The BRMC software foundation preserves time-series readings, quality state and device evidence. Our research direction is to connect those records with interventions, equipment behavior and environmental response for reproducible analysis.'],
      ['Anomaly detection','Equipment-health analytics and environmental anomaly detection can help identify developing problems before they become obvious failures. The objective is decision support grounded in observable evidence, not opaque automation.'],
      ['Forecasting and decision support','Longitudinal water-quality and equipment datasets can support forecasting models that help operators understand likely trajectories and evaluate whether intervention is warranted.'],
      ['Field and institutional research','Resilient edge operation, durable data collection, and open interfaces can support controlled experiments, public aquariums, aquaculture operations, and field deployments where connectivity and maintenance windows are constrained.']
    ],
    callouts: [['Anomaly detection','Equipment health'],['Forecasting','Water quality'],['Edge resilience','Data continuity'],['Human factors','Operator experience']]
  },
  '/cybersecurity': {
    eyebrow: 'Cybersecurity', title: 'Security is part of the control architecture',
    dek: 'Connected marine infrastructure deserves the same disciplined trust, identity, logging, segmentation, and failure planning expected of other cyber-physical systems.', icon: ShieldCheck,
    sections: [
      ['Minimize trust','Access should be explicit, scoped, authenticated, and limited to what a user, service, or device actually needs. BattleReef favors constrained trust relationships over broad implicit access.'],
      ['Authenticate devices and operators','Control commands have physical consequences. Device identity, operator identity, transport security, and role-based authorization are therefore engineering concerns, not optional administrative features.'],
      ['Make actions auditable','Commands, state changes, alerts, device reports, and security-relevant events should leave durable evidence. Auditability supports troubleshooting, incident analysis, accountability, and continuous improvement.'],
      ['Verify the physical system','A device reporting success is not always proof of a successful physical outcome. Where practical, BattleReef uses independent telemetry to challenge self-reported state and detect discrepancies between digital intent and physical behavior.']
    ],
    callouts: [['Identity','Explicit trust'],['Transport','mTLS'],['Control','RBAC'],['Evidence','Append-only audit']]
  },
  '/open-source': {
    eyebrow: 'Open engineering', title: 'Inspectable systems improve faster',
    dek: 'BattleReef uses open-source development to make architecture, interfaces, and engineering decisions easier to examine, test, extend, and improve.', icon: Github,
    sections: [
      ['Open architecture','Documented interfaces and modular services make it possible to integrate new sensors, devices, analytical services, and operator experiences without abandoning the core platform.'],
      ['Engineering in public','The public BRMC and BattleReef Mobile repositories document implementation, architecture, testing and development progress. Physical controller designs remain prospective; software visibility is not a claim that hardware manufacturing or certification is complete.'],
      ['A platform for experimentation','Researchers, engineers, aquarists, and operators can use the codebase as a foundation for new control strategies, integrations, analytics, and deployment models.'],
      ['Interoperability over lock-in','The long-term objective is a marine technology ecosystem where operators own their data and can choose, replace, or extend components without surrendering the system to a closed vendor stack.']
    ],
    callouts: [['Source','Inspectable'],['Interfaces','Documented'],['Data','Operator-owned'],['Design','Extensible']],
    links: [['Explore BRMC on GitHub','https://github.com/DCMedic/BattleReef-Marine-Controller'],['Explore Mobile on GitHub','https://github.com/DCMedic/BattleReef-Mobile']]
  },
  '/about': {
    eyebrow: 'BattleReef, Ltd.', title: 'Marine engineering where software meets seawater',
    dek: 'BattleReef develops secure marine automation and research technology for environments where water quality, uptime, data, and trustworthy control all matter.', icon: Building2,
    sections: [
      ['Why BattleReef exists','Living aquatic environments depend on physical infrastructure, sensing, networking, software, data, and human decisions at the same time. BattleReef exists to engineer those layers together instead of treating them as unrelated products.'],
      ['Engineering direction','BattleReef is developing a shared marine automation architecture, prospective consumer, industrial and enterprise BRMC hardware, and a standalone aquarium-management mobile application. These product tracks advance at different rates and share an emphasis on trustworthy data, interoperability and maintainability.'],
      ['Design philosophy','BattleReef favors modular architecture, durable telemetry, explicit trust, predictable failure behavior, and evidence-driven operations. The objective is infrastructure that remains understandable as it becomes more capable.'],
      ['Current priorities','Advance the BRMC software foundation, close the hardware engineering and prototype validation gates, prepare BattleReef Mobile for controlled beta distribution, and build the evidence layer for future research and analytics. These are development goals, not claims of deployed products.'],
      ['Long-term vision','The larger goal is an engineering and research platform where automation can be explained, device identity is explicit, environmental history is durable, and advanced analytics can improve decisions without hiding how those decisions were reached.']
    ],
    callouts: [['Focus','Marine systems'],['Method','Systems engineering'],['Foundation','Open architecture'],['Direction','Research technology']]
  },
  '/contact': {
    eyebrow: 'Collaboration', title: 'Have a marine system worth solving?',
    dek: 'BattleReef is interested in technically serious collaborations involving marine automation, public aquariums, aquaculture, research systems, and ocean technology.', icon: Mail,
    sections: [
      ['Public aquariums and life-support systems','Explore opportunities around telemetry, operational visibility, maintainability, control architecture, and modernization of complex aquatic infrastructure.'],
      ['Research and field systems','Discuss instrumented platforms, controlled experiments, edge telemetry, long-duration data collection, and research-oriented automation.'],
      ['Aquaculture and advanced aquatic operations','Evaluate scalable monitoring and automation architectures where uptime, water quality, equipment coordination, and traceability are mission-critical.'],
      ['Open-source and technical collaboration','Contribute integrations, testing, architecture ideas, documentation, analytical capabilities, or deployment experience to the BattleReef ecosystem.']
    ],
    callouts: [['Aquariums','Operations'],['Research','Telemetry'],['Aquaculture','Automation'],['Open source','Engineering']],
    links: [['Start a conversation','mailto:contact@battlereef.com'],['GitHub','https://github.com/DCMedic']]
  }
}

export function SitePage({ path, authority }) {
  const page = pageData[path]
  if (!page) return <NotFound />
  const Icon = page.icon
  return <div className="site-shell detail-page">
    <SiteHeader path={path}/>
    <main id="main-content" tabIndex={-1}>
      <section className="detail-hero section-pad">
        <div className="detail-hero-copy"><a className="back-link" href="/"><ArrowLeft size={16}/> Home</a><p className="eyebrow"><span/>{page.eyebrow}</p><h1>{page.title}</h1><p className="detail-dek">{page.dek}</p>{page.links?.length ? <div className="hero-actions">{page.links.map(([label,url],i)=><a key={label} className={i === 0 ? "button button-primary" : "button button-ghost"} href={url} target={url.startsWith('http')?'_blank':undefined} rel={url.startsWith('http')?'noreferrer':undefined}>{label}<ArrowRight size={17}/></a>)}</div>:null}</div>
        <div className="detail-hero-art"><div className="detail-icon-ring"><Icon size={74} strokeWidth={1.15}/></div></div>
      </section>
      <section className="detail-callouts section-pad">{page.callouts.map(([k,v])=><article key={k}><strong>{k}</strong><p>{v}</p></article>)}</section>
      {path === '/brmc' && <ProductFamily/>}
      <section className="detail-sections section-pad">{page.sections.map(([heading,text])=><article key={heading}><div><h2>{heading}</h2><p>{text}</p></div></article>)}</section>
      {authority}
      {path === '/brmc' && <DevelopmentStatus/>}
      <section className="detail-cta section-pad"><div><p className="eyebrow"><span/>BattleReef</p><h2>Engineering for the living ocean.</h2></div><div><p>Explore the platform, research direction, and open engineering work behind BattleReef.</p><div className="detail-cta-links"><a href="/brmc">BRMC</a><a href="/mobile">Mobile</a><a href="/research">Research</a><a href="/open-source">Open Source</a><a href="/contact">Collaborate</a></div></div></section>
    </main>
    <SiteFooter />
  </div>
}

function NotFound(){return <div className="site-shell detail-page"><SiteHeader /><main id="main-content" tabIndex={-1}><section className="detail-hero section-pad"><div className="detail-hero-copy"><p className="eyebrow"><span/>404</p><h1>That route is beyond the reef.</h1><p className="detail-dek">The page you requested does not exist or has moved.</p><a className="button button-primary" href="/">Return home <ArrowRight size={17}/></a></div><div className="detail-hero-art"><div className="detail-icon-ring"><Waypoints size={74} strokeWidth={1.15}/></div></div></section></main><SiteFooter /></div>}

export const validSitePaths = Object.keys(pageData)
