import { business } from './business';

export const brands = ['Toyota', 'Honda', 'Suzuki', 'Hyundai', 'Kia', 'Nissan', 'Mitsubishi', 'MG', 'Changan', 'Haval'];

export const reasons = [
  { icon: 'wrench', title: 'Experienced Technicians', text: 'Work is assigned by speciality, from engines to electrics.' },
  { icon: 'receipt', title: 'Transparent Pricing', text: 'You see the estimate and approve it before repairs begin.' },
  { icon: 'package', title: 'Quality Parts', text: 'Part options are explained so you can choose what suits your budget.' },
  { icon: 'scan', title: 'Modern Diagnostics', text: 'Scan tools and testing to find causes, not just symptoms.' },
  { icon: 'users', title: 'Customer-Focused', text: 'Plain-language updates and straightforward answers.' },
  { icon: 'clock', title: 'Reliable Turnaround', text: 'A realistic time estimate, and a heads-up if it changes.' },
  { icon: 'search', title: 'Attention to Detail', text: 'Checks and a road test where needed before handover.' },
  { icon: 'calendar', title: 'Easy Scheduling', text: 'Request a slot online or message us on WhatsApp.' },
] as const;

export const process = [
  { title: 'Contact or Book', text: 'Call, send a WhatsApp message or submit the form. We reply to agree a time.' },
  { title: 'Vehicle Inspection', text: 'A technician checks your car, runs diagnostics and notes what needs attention.' },
  { title: 'Repair & Approval', text: 'You receive the findings and estimate. Work starts only once you approve.' },
  { title: 'Delivery & Follow-up', text: 'We hand over, explain what was done and follow up if anything needs checking.' },
];

const openDays = business.hours.filter((h) => h.open);
const closed = business.hours.filter((h) => !h.open).map((h) => h.day);

export const faqs = [
  { q: 'Do I need an appointment?', a: 'Walk-ins are welcome when a bay is free, but booking ahead helps us set aside time and the right technician for your car.' },
  { q: 'Which car brands do you service?', a: `At our Faisalabad workshop we service common brands in Pakistan including ${brands.slice(0, -1).join(', ')} and ${brands[brands.length - 1]}. For other or imported models, message us first.` },
  { q: 'Do you provide engine diagnostics?', a: 'Yes. We read fault codes and live data, then test the suspected components before recommending a repair.' },
  { q: 'Can I request a service estimate through WhatsApp?', a: 'Yes. Send your car make, model, year and a description or photo of the problem. An initial estimate may change after physical inspection.' },
  { q: 'What are your opening hours?', a: `We are open ${openDays.length} days a week${closed.length ? ` and closed on ${closed.join(' and ')}` : ''}. See the contact section for exact timings, and call ahead on public holidays.` },
  { q: 'Do you provide genuine replacement parts?', a: 'Availability varies by model. We tell you whether a part is genuine, OEM or aftermarket before fitting it, so you can decide.' },
  { q: 'Do you work on hybrid and electric cars?', a: 'Yes. We work on EFI, hybrid and electric vehicles. Message us with the model and the problem so we can plan the visit.' },
  { q: 'Is there a guarantee on parts?', a: 'Imported and electrical parts do not carry a guarantee. We tell you this before fitting them.' },
  { q: 'How long does a typical repair take?', a: 'Routine services are often same-day. Larger engine, transmission or paint jobs can take several days. We give an estimate after inspection.' },
  { q: 'Do you offer a vehicle inspection before purchase?', a: 'Yes. Our inspection covers mechanical, electrical and body checks and gives you a list of findings before you buy.' },
];

/** "What is your car doing?" — points to where a check usually starts, not a diagnosis. */
export const symptoms = [
  { label: 'AC not cooling', service: 'ac', hint: 'Often low gas from a leak, a blocked condenser or a compressor fault.' },
  { label: 'Check-engine light', service: 'diagnostics', hint: 'A scan reads the stored codes, then testing confirms the actual cause.' },
  { label: 'Brake noise', service: 'brakes', hint: 'Worn pads or discs are common. Have this checked soon.' },
  { label: 'Won’t start', service: 'battery', hint: 'We test the battery and charging system first.' },
  { label: 'Knocking over bumps', service: 'suspension', hint: 'Usually worn bushes, links or shock absorbers.' },
  { label: 'Steering vibration', service: 'alignment', hint: 'Wheel balance and alignment are the first things to check.' },
  { label: 'Gear shifting hard', service: 'transmission', hint: 'Could be clutch wear, linkage or transmission fluid.' },
  { label: 'Dents or scratches', service: 'body', hint: 'Send a photo on WhatsApp for an initial opinion.' },
];
