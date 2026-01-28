// import { useState, useRef } from 'react';
// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
// import emailjs from '@emailjs/browser';

// const SERVICE_ID = 'service_jyp7jys';
// const ADMIN_TEMPLATE_ID = 'template_2c7ptyd';
// const AUTO_REPLY_TEMPLATE_ID = 'template_88rls9k'; // Comment out send if auto-reply is linked in dashboard
// const PUBLIC_KEY = 'RLnV7-kKodxPyVghA';

// const contactInfo = [
//   { icon: <MapPin className="w-6 h-6" />, title: 'Address', details: ['Jinnah Avenue, Blue Area Islamabad'] },
//   { icon: <Phone className="w-6 h-6" />, title: 'Phone', details: ['+92 317 0271029'] },
//   { icon: <Mail className="w-6 h-6" />, title: 'Email', details: ['muhammadyasirkha318@gmail.com'] },
//   { icon: <Clock className="w-6 h-6" />, title: 'Open Hours', details: ['Monday - Sunday', '8:00am - 9:00pm'] },
// ];

// const Contact = () => {
//   const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

//   const formRef = useRef<HTMLFormElement>(null);
//   const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
//   const [message, setMessage] = useState('');

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if (!formRef.current) return;

//     setStatus('loading');
//     setMessage('');

//     try {
//       // Send to Owner/Admin
//       const adminRes = await emailjs.sendForm(
//         SERVICE_ID,
//         ADMIN_TEMPLATE_ID,
//         formRef.current,
//         { publicKey: PUBLIC_KEY }
//       );
//       console.log('Admin email sent:', adminRes.status, adminRes.text);

//       // Optional: Send Auto-Reply to User (remove/comment if linked in EmailJS dashboard)
//       // const replyRes = await emailjs.sendForm(
//       //   SERVICE_ID,
//       //   AUTO_REPLY_TEMPLATE_ID,
//       //   formRef.current,
//       //   { publicKey: PUBLIC_KEY }
//       // );
//       // console.log('Auto-reply sent:', replyRes.status, replyRes.text);

//       setStatus('success');
//       setMessage('Thank you! Your reservation has been sent. We will contact you soon.');
//       formRef.current.reset();
//     } catch (error: any) {
//       console.error('EmailJS error:', error);
//       setStatus('error');
//       setMessage(error.text || 'Something went wrong. Please try again later.');
//     }
//   };

//   return (
//     <section id="contact" className="section-padding bg-cream-section" ref={ref}>
//       <div className="container mx-auto px-4">
//         {/* Header */}
//         <motion.div
//           className="text-center max-w-3xl mx-auto mb-12"
//           initial={{ opacity: 0, y: 30 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.6 }}
//         >
//           <span className="text-accent uppercase tracking-wider text-sm font-semibold mb-4 block">
//             Contact
//           </span>
//           <h2 className="section-heading">Have a Questions?</h2>
//           <p className="section-subheading">
//             Far far away, behind the word mountains, far from the countries Vokalia 
//             and Consonantia, there live the blind texts.
//           </p>
//         </motion.div>

//         <div className="grid lg:grid-cols-2 gap-12">
//           {/* Contact Info */}
//           <div>
//             <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
//               {contactInfo.map((info, index) => (
//                 <motion.div
//                   key={info.title}
//                   className="text-center p-8 bg-card rounded-lg shadow-md hover:shadow-xl transition-all duration-300 min-w-[240px]"
//                   initial={{ opacity: 0, y: 30 }}
//                   animate={inView ? { opacity: 1, y: 0 } : {}}
//                   transition={{ duration: 0.6, delay: index * 0.1 }}
//                 >
//                   <div className="mx-auto mb-5 text-4xl text-coffee-gold">
//                     {info.icon}
//                   </div>
//                   <h3 className="text-xl font-heading font-bold text-coffee-dark mb-3">
//                     {info.title}
//                   </h3>
//                   {info.details.map((detail, i) => (
//                     <p
//                       key={i}
//                       className="text-muted-foreground text-sm font-medium max-w-full truncate"
//                       title={detail}
//                     >
//                       {detail}
//                     </p>
//                   ))}
//                 </motion.div>
//               ))}
//             </div>
//           </div>

//           {/* Form */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={inView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.6, delay: 0.2 }}
//           >
//             <form ref={formRef} onSubmit={handleSubmit} className="bg-card p-8 rounded-lg shadow-lg">
//               <div className="grid md:grid-cols-2 gap-6">
//                 <input
//                   type="text"
//                   name="name"
//                   placeholder="Your Name"
//                   required
//                   className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder:text-muted-foreground bg-background"
//                 />
//                 <input
//                   type="email"
//                   name="email"
//                   placeholder="Your Email"
//                   required
//                   className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder:text-muted-foreground bg-background"
//                 />
//                 <input
//                   type="tel"
//                   name="phone"
//                   placeholder="Your Phone"
//                   required
//                   className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder:text-muted-foreground bg-background"
//                 />
//                 <input
//                   type="date"
//                   name="date"
//                   required
//                   className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-foreground bg-background"
//                 />
//                 <select
//                   name="time"
//                   required
//                   className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-foreground bg-background"
//                 >
//                   <option value="">Select Time</option>
//                   <option value="8:00 AM">8:00 AM</option>
//                   <option value="9:00 AM">9:00 AM</option>
//                   <option value="10:00 AM">10:00 AM</option>
//                    <option value="11:00 AM">11:00 AM</option>
//                     <option value="12:00 PM">12:00 PM</option>
//                      <option value="01:00 PM">01:00 PM</option>
//                       <option value="02:00 PM">02:00 PM</option>
//                        <option value="03:00 PM">03:00 PM</option>
//                         <option value="04:00 PM">04:00 PM</option>
//                          <option value="05:00 PM">05:00 PM</option>
//                           <option value="06:00 PM">06:00 AM</option>
//                            <option value="07:00 PM">07:00 PM</option>
//                             <option value="08:00 PM">08:00 PM</option>
//                   {/* Add more as needed */}
//                   <option value="8:00 PM">8:00 PM</option>
//                 </select>
//                 <input
//                   type="number"
//                   name="guests"
//                   placeholder="Number of Guests"
//                   min="1"
//                   required
//                   className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder:text-muted-foreground bg-background"
//                 />
//               </div>
//               <textarea
//                 name="message"
//                 placeholder="Special Requests / Message"
//                 rows={4}
//                 className="w-full p-3 mt-6 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder:text-muted-foreground bg-background"
//               ></textarea>

//               <button
//                 type="submit"
//                 disabled={status === 'loading'}
//                 className="mt-6 bg-accent text-white px-8 py-3 rounded-md font-semibold hover:bg-accent/90 transition disabled:opacity-50 flex items-center gap-2"
//               >
//                 <Send className="w-5 h-5" />
//                 {status === 'loading' ? 'Sending...' : 'Book Table'}
//               </button>

//               {status === 'success' && (
//                 <p className="mt-4 text-green-600 font-medium text-center">{message}</p>
//               )}
//               {status === 'error' && (
//                 <p className="mt-4 text-red-600 font-medium text-center">{message}</p>
//               )}
//             </form>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;