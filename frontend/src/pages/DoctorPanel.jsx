import { ClipboardList, ArrowRight } from 'lucide-react';

export default function DoctorPanel() {
  return <main className="shell workspace"><div className="heading"><div className="eyebrow"><ClipboardList size={17} /> Clinic staff</div><h1>Doctor panel</h1><p>Visit status updates</p></div>
    <section className="journey" aria-label="Visit workflow">
      {['Booked', 'Checked in', 'In consultation', 'Completed'].map((step, index) => <div key={step}><span>{index + 1}</span>{step}{index < 3 && <ArrowRight size={18} />}</div>)}
    </section>
    <p className="empty">Visit status controls will appear here.</p>
  </main>;
}
