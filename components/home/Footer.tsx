export default function Footer() {
  return (
    <footer className="bg-forestDeep text-ivory/70">
      <div className="max-w-content mx-auto px-6 lg:px-10 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <p className="font-display text-lg text-ivory mb-3">Swasi Healthcare</p>
          <p className="text-sm leading-relaxed">
            Swasi Healthcare brings together Ayurveda, Siddha, Naturopathy and traditional
            therapies under one roof — treating the root cause with personalised,
            non-surgical, natural care.
          </p>
        </div>

        <div>
          <p className="text-sm font-medium text-ivory mb-4">Quick Links</p>
          <ul className="space-y-2 text-sm">
            {["Home", "About", "Treatments", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="hover:text-gold transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-ivory mb-4">Services</p>
          <ul className="space-y-2 text-sm">
            {["Ayurveda", "Siddha", "Naturopathy", "Acupuncture"].map((l) => (
              <li key={l}>
                <a href="#treatments" className="hover:text-gold transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-ivory mb-4">Contact</p>
          <ul className="space-y-2 text-sm">
            <li>Madurai & Chennai, Tamil Nadu</li>
            <li>
              <a href="tel:+919840011223" className="hover:text-gold transition-colors">
                +91 98400 11223
              </a>
            </li>
            <li>
              <a href="mailto:care@swasihealthcare.in" className="hover:text-gold transition-colors">
                care@swasihealthcare.in
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10 py-6 text-center text-xs text-ivory/40">
        © {new Date().getFullYear()} Swasi Healthcare. All rights reserved.
      </div>
    </footer>
  );
}
