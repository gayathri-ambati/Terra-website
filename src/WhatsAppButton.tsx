// import { FaWhatsapp } from "react-icons/fa";

// export default function WhatsAppButton() {
//   const message = encodeURIComponent(
//     "Hello Terra Ecopreneurs, I'm interested in your sustainability solutions (energy efficiency, clean energy, agriculture & TRANSFORM). Could we talk?"
//   );

//   return (
//     <a
//       href={`https://wa.me/+91 9900108813?text=${message}`}
//       target="_blank"
//       rel="noopener noreferrer"
//       className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
//       style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}
//       aria-label="Chat with Terra Ecopreneurs on WhatsApp"
//     >
//       <FaWhatsapp size={30} className="text-white" />
//     </a>
//   );
// }




import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phoneNumber = "919900108813";

  const message = encodeURIComponent(
    "Hello Terra Ecopreneurs, I'm interested in your sustainability solutions (energy efficiency, clean energy, agriculture & TRANSFORM). Could we talk?"
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Terra Ecopreneurs on WhatsApp"
      className="fixed bottom-6 right-6 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl"
    >
      <FaWhatsapp size={32} />
    </a>
  );
}
