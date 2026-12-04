export function getWebsitePackages(language: "el" | "en") {
  const isGreek = language === "el";
  return [
    {
      id: "starter",
      name: isGreek ? "Ιστοσελίδα Εκκίνησης" : "Starter Website",
      price: "€390",
      description: isGreek
        ? "Όλες οι βασικές πληροφορίες της επιχείρησής σας σε μία σελίδα, με μοντέρνο σχεδιασμό και φόρμα επικοινωνίας. Ένας απλός και αποτελεσματικός τρόπος για να αποκτήσετε επαγγελματική παρουσία στο διαδίκτυο."
        : "All your essential business information on a single page, with a modern design and a contact form. A simple and effective way to establish your online presence.",
      features: isGreek
        ? [
            "Μία σελίδα με όλες τις βασικές ενότητες",
            "Προσαρμοσμένος σχεδιασμός για όλες τις συσκευές",
            "Βασική βελτιστοποίηση SEO",
          ]
        : [
            "One page with all the key sections",
            "Responsive design across devices",
            "Basic SEO",
          ],
    },
    {
      id: "professional",
      name: isGreek ? "Επαγγελματική Ιστοσελίδα" : "Professional Website",
      price: "€690",
      description: isGreek
        ? "Για επαγγελματίες που θέλουν να παρουσιάσουν το βιογραφικό, την εμπειρία, τις υπηρεσίες και τα στοιχεία επικοινωνίας τους μέσα από μια προσεγμένη και επαγγελματική ιστοσελίδα."
        : "For professionals who want to showcase their bio, experience, services, and contact information through a polished and professional website.",
      features: isGreek
        ? [
            "Έως 5 σελίδες",
            "Σελίδες βιογραφικού, υπηρεσιών και επικοινωνίας",
            "Δημιουργία και ρύθμιση Google Business Profile",
            "Βελτιστοποίηση SEO σε κάθε σελίδα",
          ]
        : [
            "Up to 5 pages",
            "Bio, services, and contact pages",
            "Google Business Profile setup",
            "SEO on every page",
          ],
    },
    {
      id: "business",
      name: isGreek ? "Εταιρική Ιστοσελίδα" : "Business Website",
      price: "€1,090",
      description: isGreek
        ? "Για επιχειρήσεις που χρειάζονται μια ολοκληρωμένη διαδικτυακή παρουσία, με οργανωμένη παρουσίαση της εταιρείας, της ομάδας, της τοποθεσίας και των υπηρεσιών τους."
        : "For businesses that need a complete online presence to present their company, team, location, and services in a clear and organised way.",
      features: isGreek
        ? [
            "Έως 10 σελίδες περιεχομένου",
            "Ξεχωριστές σελίδες για την εταιρεία, την ομάδα και τις υπηρεσίες",
            "Ενότητα νέων ή ιστολογίου για τακτικές ενημερώσεις",
            "Φωτογραφικές συλλογές του χώρου και των έργων σας",
          ]
        : [
            "Up to 10 pages of content",
            "Dedicated pages for your company, team, and services",
            "News or blog section for regular updates",
            "Photo galleries of your space and projects",
          ],
    },
    {
      id: "ecommerce",
      name: isGreek ? "Ηλεκτρονικό Κατάστημα" : "E-commerce Website",
      price: "€1,090",
      description: isGreek
        ? "Για επιχειρήσεις που θέλουν να ξεκινήσουν τις ηλεκτρονικές πωλήσεις με ένα σύγχρονο και εύχρηστο ηλεκτρονικό κατάστημα, που διευκολύνει την περιήγηση, τις αγορές και τη διαχείριση παραγγελιών."
        : "For businesses ready to sell online with a modern, user-friendly e-commerce store that makes browsing, purchasing, and managing orders simple.",
      features: isGreek
        ? [
            "Κατάλογος προϊόντων οργανωμένος ανά κατηγορία",
            "Πληρωμές με κάρτα και αντικαταβολή",
            "Διαχείριση παραγγελιών και αποστολών",
            "Εύκολη διαχείριση προϊόντων μέσα από τον πίνακα ελέγχου",
          ]
        : [
            "Product catalogue organised by category",
            "Credit card payments and cash on delivery",
            "Order and shipping management",
            "Easy product management through your dashboard",
          ],
    },
    {
      id: "custom",
      name: isGreek ? "Εξατομικευμένη Ιστοσελίδα" : "Custom Website",
      price: null,
      description: isGreek
        ? "Για έργα που απαιτούν ξεχωριστό σχεδιασμό, προηγμένες λειτουργίες και εξατομικευμένες ψηφιακές λύσεις. Συνεργαζόμαστε στενά μαζί σας για να δημιουργήσουμε μια ιστοσελίδα προσαρμοσμένη στους στόχους και τις ανάγκες σας."
        : "For projects that require a distinctive design, advanced functionality, and tailored digital solutions. We work closely with you to create a website built around your specific goals and requirements.",
      features: isGreek
        ? [
            "Σχεδιασμός από το μηδέν",
            "Εξειδικευμένες λειτουργίες, όπως online κρατήσεις ή δεύτερη γλώσσα",
            "Διαδραστικά στοιχεία",
            "Προσωπική συνεργασία σε κάθε στάδιο του έργου",
          ]
        : [
            "Designed from scratch",
            "Custom features, such as online booking or a second language",
            "Interactive elements",
            "One-on-one collaboration at every stage",
          ],
    },
  ];
}
