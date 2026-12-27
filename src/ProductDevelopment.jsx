import { useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import consumer from './assets/concepts/consumer.webp'
import industrial from './assets/concepts/industrial.webp'
import enterprise from './assets/concepts/enterprise.webp'

const concepts = [
  { name: 'Consumer', image: consumer, alt: 'BattleReef consumer enclosure design with a landscape touchscreen and sculpted base beside a reef aquarium', width: 1248, height: 832, stage: 'Engineering candidate', audience: 'Advanced home aquariums and reef keepers', description: 'A desktop controller designed around a 10.1-inch touchscreen target, compact sculpted enclosure and a modular path to monitoring and equipment coordination. The enclosure and electronics are undergoing engineering review; the design is not released for manufacture.' },
  { name: 'Industrial', image: industrial, alt: 'Prospective compact rackmount marine controller with dark chassis, front handles and narrow blue accent', stage: 'Hardware concept', audience: 'Aquaculture and technical installations', description: 'A compact 2U rackmount design direction for equipment rooms and distributed automation, emphasizing service access, integration with facility infrastructure and predictable operation.' },
  { name: 'Enterprise', image: enterprise, alt: 'Prospective larger rackmount controller with an integrated touchscreen and rack handles', stage: 'Hardware concept', audience: 'Public aquariums and complex facilities', description: 'A rack-based operator and control platform concept for demanding multi-system environments, with an emphasis on observability, maintainability, system coordination and independent evidence.' },
]

export function ProductFamily() {
  useEffect(() => { if (location.hash === '#product-family') document.getElementById('product-family')?.scrollIntoView({ behavior: 'instant' }) }, [])
  return <section className="product-family section-pad" id="product-family" aria-labelledby="product-family-title">
    <div className="section-heading"><div><p className="eyebrow"><span/>Prospective hardware</p><h2 id="product-family-title">One platform. Three controller directions.</h2></div><p>BRMC is being developed as a shared control architecture with hardware suited to different operational environments.</p></div>
    <p className="concept-disclaimer">Illustrative concept renderings and enclosure visualizations, not evidence of manufactured products. Appearance, interfaces, dimensions and specifications may change. None of these hardware variants is represented as commercially available or certified.</p>
    <div className="product-grid">
      {concepts.map(({ name, image, alt, width = 1000, height = 750, stage, audience, description }) => <article className="product-card" key={name}>
        <img src={image} alt={alt} width={width} height={height} loading="lazy" decoding="async"/>
        <div className="product-card-copy"><p className="product-stage">{stage}</p><h3>BRMC {name}</h3><p className="product-audience">{audience}</p><p>{description}</p></div>
      </article>)}
    </div>
    <div className="ecosystem-modules">
      <h3>Prospective modular ecosystem</h3>
      <p>The controller designs are intended to work with a detachable touch console, power-management modules, dosing-pump modules, sensor hubs and expansion interfaces. These are planned product directions, with individual capabilities and compatibility subject to engineering and validation.</p>
    </div>
  </section>
}

export function DevelopmentStatus() {
  return <section className="development-status section-pad" id="development" aria-labelledby="development-title">
    <div className="section-heading"><div><p className="eyebrow"><span/>Development progress</p><h2 id="development-title">From architecture to validated systems.</h2></div><p>Software implementation and hardware readiness are tracked separately. Validation, not an announced release date, determines when each product advances.</p></div>
    <div className="milestone-list">
      <article><p className="product-stage">Implemented in the public codebase</p><h3>BRMC software foundation</h3><p>Authenticated HTTP control, MQTT mutual TLS, trusted telemetry, command acknowledgements, device health, auditability and independent physical-verification logic. Regression tests and fault-injection tooling support development validation.</p><a className="text-link" href="https://github.com/DCMedic/BattleReef-Marine-Controller" target="_blank" rel="noreferrer">Inspect the BRMC repository <ArrowRight size={16}/></a></article>
      <article><p className="product-stage">Engineering review</p><h3>Consumer hardware</h3><p>Mechanical and electronic design work has progressed to an unreleased engineering candidate. Electrical and mechanical verification, fabrication readiness, prototype bring-up and applicable compliance testing remain release gates.</p></article>
      <article><p className="product-stage">Concept development</p><h3>Industrial and enterprise hardware</h3><p>Explore enclosure, integration, operator and serviceability requirements before committing to final specifications, prototype configuration or deployment claims.</p></article>
      <article><p className="product-stage">Beta candidate 0.9.0</p><h3>BattleReef Mobile</h3><p>Local-first aquarium management has reached a repository-defined beta candidate. Authorized store setup, native build validation and internal testing precede external distribution.</p><a className="text-link" href="/mobile">Explore BattleReef Mobile <ArrowRight size={16}/></a></article>
    </div>
    <p className="development-note">Development status reviewed December 2026. The repository milestones and design direction do not imply commercial availability, field-proven performance or regulatory approval.</p>
  </section>
}
