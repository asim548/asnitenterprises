import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import HeroSection from '../../components/HeroSection';
import ContactForm from '../../components/ContactForm';
import FeedbackForm from '../../components/FeedbackForm';

export const metadata = {
  title: 'Contact Us | ASNIT Enterprises & Consultants',
  description: 'Get in touch with ASNIT Enterprises & Consultants. Head office in Multan, sub office in Rawalpindi. Engineering consultancy and EPC services.',
};

const WHATSAPP_URL = 'https://wa.me/923430038428?text=Hello%20ASNIT%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.';

export default function ContactPage() {
  return (
    <>
      <HeroSection
        title="Get In Touch"
        subtitle="Reach our engineering team for project consultation, partnerships, or general inquiries."
        compact
        backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-navy-700 mb-6">Send Us a Message</h2>
              <ContactForm />
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-navy-700 mb-2">Contact Information</h2>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-navy-700 mb-1">Head Office</h3>
                    <p className="text-sm text-gray-600">
                      Gurmani Plaza, 192A Model Town Market, Avenue Road, Multan, Pakistan
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-navy-700 mb-1">Sub Office</h3>
                    <p className="text-sm text-gray-600">
                      Lower Ground, Plaza # UC-001, Usman Commercial, Phase-8, Bahria Town, Rawalpindi, Pakistan
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
                <div className="flex gap-3 items-center">
                  <Phone className="w-5 h-5 text-gold-500 shrink-0" />
                  <a href="tel:+923430038428" className="text-sm text-navy-700 hover:text-gold-600 font-medium">
                    0343 0038428
                  </a>
                </div>
                <div className="flex gap-3 items-center">
                  <Mail className="w-5 h-5 text-gold-500 shrink-0" />
                  <a
                    href="mailto:asnitenterprises@gmail.com"
                    className="text-sm text-navy-700 hover:text-gold-600"
                  >
                    asnitenterprises@gmail.com
                  </a>
                </div>
                <div className="flex gap-3 items-start">
                  <Clock className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-navy-700">Business Hours</p>
                    <p className="text-sm text-gray-600">Monday – Friday: 9:00 AM – 6:00 PM</p>
                    <p className="text-sm text-gray-600">Saturday: 9:00 AM – 1:00 PM</p>
                  </div>
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold px-5 py-2.5 rounded text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="rounded-lg overflow-hidden border border-gray-200 h-48">
                <iframe
                  src="https://maps.google.com/maps?q=Gurmani+Plaza+192A+Model+Town+Market+Multan+Pakistan&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="ASNIT Head Office Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-navy-700 text-center mb-2">Share Your Experience</h2>
          <p className="text-sm text-gray-600 text-center mb-6">
            We value your feedback. Let us know about your experience working with ASNIT.
          </p>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <FeedbackForm />
          </div>
        </div>
      </section>

      <section className="w-full">
        <iframe
          src="https://maps.google.com/maps?q=Gurmani+Plaza+192A+Model+Town+Market+Multan+Pakistan&output=embed"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="ASNIT Head Office — Multan"
        />
      </section>
    </>
  );
}
