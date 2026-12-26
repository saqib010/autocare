/**
 * Customer reviews. Use a customer's words or photo only with their permission.
 * `avatar` is a file in public/images/avatars (without .svg).
 */
export interface Testimonial {
  name: string;
  avatar?: string;
  vehicle: string;
  service: string;
  rating: number;
  date: string;
  text: string;
}

export const testimonials: Testimonial[] = [
  { name: 'Ahmed Raza', avatar: 'ahmed', vehicle: 'Toyota Corolla', service: 'General maintenance', rating: 5, date: '2026-12-12', text: 'Had my Corolla serviced here recently. The team explained the issues clearly, completed the work professionally, and the overall experience was smooth. Definitely recommend them.' },
  { name: 'Ayesha Siddiqui', avatar: 'ayesha', vehicle: 'Suzuki Alto', service: 'AC repair', rating: 5, date: '2026-11-27', text: 'My AC was barely cooling. They found a leak instead of just refilling gas, showed me where it was, and it has been chilled since.' },
  { name: 'Usman Tariq', avatar: 'usman', vehicle: 'Honda Civic', service: 'Suspension repair', rating: 5, date: '2026-11-08', text: 'The knock over speed breakers on Jaranwala Road is finally gone. They changed only the parts that were actually worn.' },
  { name: 'Hira Shahzad', avatar: 'hira', vehicle: 'Kia Picanto', service: 'Battery replacement', rating: 4, date: '2026-10-21', text: 'Car would not start in the morning. Battery was tested and replaced the same day. Waiting area could be a bit better.' },
  { name: 'Bilal Chaudhry', avatar: 'bilal', vehicle: 'Toyota Fortuner', service: 'Pre-purchase inspection', rating: 5, date: '2026-10-02', text: 'Got an inspection done before buying. The written list showed repaint on two panels, which saved me from overpaying.' },
  { name: 'Mahnoor Iqbal', avatar: 'mahnoor', vehicle: 'Suzuki Cultus', service: 'Brake service', rating: 5, date: '2026-09-15', text: 'As a first-time car owner I appreciated that nobody talked down to me. Estimate first, then work. Brakes feel solid.' },
  { name: 'Hamza Javed', vehicle: 'Changan Alsvin', service: 'Engine diagnostics', rating: 4, date: '2026-08-29', text: 'Check-engine light traced to a sensor. Took longer than I expected, but they kept me updated on WhatsApp.' },
  { name: 'Sana Malik', vehicle: 'Honda City', service: 'Denting & painting', rating: 5, date: '2026-08-10', text: 'The colour match on my rear door is excellent. You cannot tell it was dented.' },
  { name: 'Faisal Mehmood', vehicle: 'Hyundai Elantra', service: 'Oil & filter change', rating: 3, date: '2026-07-22', text: 'Work was fine and the oil grade was correct, but it was busy on Saturday and I waited almost an hour past my slot.' },
];

export const averageRating = Math.round((testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length) * 10) / 10;
