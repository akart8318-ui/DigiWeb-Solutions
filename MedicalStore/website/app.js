(function () {
  "use strict";

  const STORAGE_KEY = "digiweb_up_fsda_demo_v1";

  const DEFAULT_STATE = {
    mode: "retail",
    lang: "en",
    store: {
      name: "Shree Ganesh Medical Store",
      address: "Shop No. 12, Station Road, Hazratganj, Lucknow, Uttar Pradesh 226001",
      shortAddress: "Hazratganj, Lucknow, UP",
      lic20B: "UP32 20B 000000",
      lic21B: "UP32 21B 000000",
      owner: "Ramesh Chandra Gupta",
      validity: "31 Dec 2029",
      phone: "+91 98000 00000",
      hours: "Mon – Sun, 8:00 AM – 10:00 PM",
      url: "https://medical-store-demo.akart8318.workers.dev",
    },
    pharmacist: {
      name: "Rajesh Kumar Verma",
      qualification: "Registered Pharmacist · D.Pharm",
      regNo: "UP 000000",
      duty: "9:00 AM – 8:00 PM",
      photo: "",
    },
    lastUpdated: "28 Dec 2026",
    medicines: [
      { id: 1, brand: "Dolo 650", generic: "Paracetamol 650 mg", company: "Micro Labs Ltd", category: "Fever & Pain", pack: "15 Tabs", ptr: 24.5, ptc: 33.8, status: "In Stock" },
      { id: 2, brand: "Pan-D", generic: "Pantoprazole 40 mg + Domperidone 30 mg", company: "Alkem Laboratories", category: "Acidity & Gastro", pack: "15 Caps", ptr: 142.0, ptc: 199.0, status: "In Stock" },
      { id: 3, brand: "Omez 20", generic: "Omeprazole 20 mg", company: "Dr. Reddy's Labs", category: "Acidity & Gastro", pack: "20 Caps", ptr: 44.0, ptc: 61.5, status: "In Stock" },
      { id: 4, brand: "Cetzine 10", generic: "Cetirizine 10 mg", company: "Dr. Reddy's Labs", category: "Allergy", pack: "10 Tabs", ptr: 15.2, ptc: 21.0, status: "In Stock" },
      { id: 5, brand: "Montair LC", generic: "Montelukast 10 mg + Levocetirizine 5 mg", company: "Cipla Ltd", category: "Allergy", pack: "15 Tabs", ptr: 218.0, ptc: 304.0, status: "Low Stock" },
      { id: 6, brand: "Glycomet 500 SR", generic: "Metformin 500 mg SR", company: "USV Pvt Ltd", category: "Diabetes", pack: "20 Tabs", ptr: 36.4, ptc: 50.2, status: "In Stock" },
      { id: 7, brand: "Amlokind 5", generic: "Amlodipine 5 mg", company: "Mankind Pharma", category: "BP & Heart", pack: "15 Tabs", ptr: 14.0, ptc: 22.5, status: "In Stock" },
      { id: 8, brand: "Telma 40", generic: "Telmisartan 40 mg", company: "Glenmark Pharma", category: "BP & Heart", pack: "15 Tabs", ptr: 162.0, ptc: 224.0, status: "In Stock" },
      { id: 9, brand: "Augmentin 625 Duo", generic: "Amoxycillin 500 mg + Clavulanic Acid 125 mg", company: "GSK Pharmaceuticals", category: "Antibiotics", pack: "10 Tabs", ptr: 158.0, ptc: 223.0, status: "In Stock" },
      { id: 10, brand: "Azee 500", generic: "Azithromycin 500 mg", company: "Cipla Ltd", category: "Antibiotics", pack: "5 Tabs", ptr: 92.5, ptc: 132.0, status: "Low Stock" },
      { id: 11, brand: "Becosules", generic: "Vitamin B-Complex + Vitamin C", company: "Pfizer Ltd", category: "Vitamins", pack: "20 Caps", ptr: 39.0, ptc: 54.0, status: "In Stock" },
      { id: 12, brand: "Shelcal 500", generic: "Calcium 500 mg + Vitamin D3", company: "Torrent Pharma", category: "Vitamins", pack: "15 Tabs", ptr: 102.0, ptc: 144.0, status: "In Stock" },
      { id: 13, brand: "Combiflam", generic: "Ibuprofen 400 mg + Paracetamol 325 mg", company: "Sanofi India", category: "Fever & Pain", pack: "20 Tabs", ptr: 32.8, ptc: 46.5, status: "Low Stock" },
      { id: 14, brand: "Ecosprin 75", generic: "Aspirin 75 mg Gastro-Resistant", company: "USV Pvt Ltd", category: "BP & Heart", pack: "14 Tabs", ptr: 4.1, ptc: 5.8, status: "Out of Stock" },
    ],
  };

  const I18N = {
    en: {
      demoLabel: "DigiWeb Live Template",
      modeRetail: "Retail Store",
      modeHospital: "Hospital (PTR/PTC)",
      btnAdmin: "Try Admin Panel",
      hdrSubRetail: "Public Compliance Portal · Sample Demo",
      hdrSubHospital: "Hospital Pharmacy Portal · Sample Demo",
      navLicence: "Drug Licence",
      navPharmacist: "Pharmacist",
      navStock: "Weekly Stock",
      navQR: "Counter QR",
      navFAQ: "Rule FAQ",
      btnScanQR: "Print QR",
      heroModeTagRetail: "UP FSDA Public Compliance Portal",
      heroModeTagHospital: "UP FSDA Hospital Pharmacy Portal (PTR & PTC)",
      sampleBadge: "Sample Demo Data",
      heroDesc: "Publicly displays our Drug Licence, registered pharmacist details, and weekly updated medicine availability for complete transparency at the billing counter.",
      heroBtnStock: "Check Medicine Stock",
      heroBtnLicence: "View Drug Licence",
      noDeliveryNote: "Information-only portal: Online medicine ordering or home delivery is not required under the UP FSDA rule.",
      dossierTitle: "Compliance Snapshot",
      lastUpdatedLabel: "Stock last updated:",
      dlLicence: "Drug Licence (20B / 21B)",
      dlOwner: "Licence Holder (Owner)",
      dlPharmacist: "Registered Pharmacist",
      dlReg: "UP Pharmacy Council Reg.",
      dlStock: "Medicines Listed",
      dlHospital: "Hospital PTR & PTC",
      dlHospitalVal: "Publicly Listed",
      editInAdmin: "Edit these details in Admin Panel →",
      secLicenceTitle: "Drug Licence & Store Owner Details",
      secLicenceSub: "Verified retail licence numbers and licence holder details displayed publicly for customers and inspecting officers.",
      btnViewCert: "View Sample Certificate",
      lStoreName: "Medical Store Name",
      lAddress: "Complete Shop Address",
      lOwner: "Licence Holder (Owner)",
      lPhone: "Store Contact Number",
      lHours: "Operating Hours",
      samplePlaceholder: "Sample",
      lic20BDesc: "Retail sale of drugs other than those specified in Schedules C, C(1) and X.",
      lic21BDesc: "Retail sale of drugs specified in Schedules C and C(1) (excluding Schedule X).",
      licValid: "Valid till:",
      licAuthority: "Issued by:",
      secPharmTitle: "Assigned Registered Pharmacist",
      secPharmSub: "Name, photo, and UP Pharmacy Council registration number of the qualified pharmacist supervising medicine dispensing.",
      pharmPhotoNote: "Replace with live photo in Admin Panel",
      pharmCouncil: "UP State Pharmacy Council · Sample Profile",
      pmRegLabel: "Registration Number",
      pmDutyLabel: "Duty Timings",
      pmStatusLabel: "Dispensing Status",
      pmActive: "Assigned & Active",
      btnUploadPharmPhoto: "Upload Real Pharmacist Photo",
      instantPreviewNote: "Updates instantly on this screen",
      secStockTitle: "Weekly Updated Medicine Stock",
      secStockSubRetail: "Search available medicines updated every week. Toggle Hospital Pharmacy mode at the top to see mandatory PTR & PTC pricing columns.",
      secStockSubHospital: "Complete medicine stock with mandatory hospital-premise Brand, Generic, Manufacturer, PTR, and PTC transparency columns.",
      btnExportCSV: "Download CSV",
      btnUpdateStock: "Update Stock",
      hcTitle: "Hospital Pharmacy Transparency Mode Active",
      hcDesc: "Showing Brand Name, Generic Name, Manufacturer Company, Purchase Price (PTR — Price to Retailer), and Patient Price (PTC — Price to Consumer). Prices shown carry an asterisk (*) as sample demo figures — replace with actual billing values in the Admin Panel.",
      statTotalLbl: "Total Listed",
      statInLbl: "In Stock",
      statLowLbl: "Low Stock",
      statOutLbl: "Out of Stock",
      sampleMedNote: "Sample demonstration medicine list — update via Admin Panel",
      colBrand: "Brand Name",
      colGeneric: "Generic Name",
      colCompany: "Manufacturer",
      colPack: "Pack",
      colPTR: "PTR (Purchase)*",
      colPTC: "PTC (Patient)*",
      colStatus: "Stock Status",
      emptyMsg: "No medicines match your current search or filter.",
      btnResetFilters: "Reset Filters",
      secQRTitle: "Printable Billing Counter QR Standee",
      secQRSub: "UP FSDA requires a clear QR code and website link displayed at the billing counter so customers and inspectors can scan and verify details immediately.",
      qrChk1: "Real, scannable QR generated offline for your live store URL",
      qrChk2: "Print directly on A5 acrylic standee or sticker in one click",
      qrChk3: "Download high-resolution PNG card ready for your local print shop",
      qrChk4: "Updates automatically if you change Store Name or URL in Admin Panel",
      qrLinkLbl: "Public Website Link",
      btnCopy: "Copy",
      btnPrintStandee: "Print Counter Standee",
      btnDownloadQR: "Download PNG Card",
      standeeTop: "UP FSDA PUBLIC INFORMATION",
      standeeScan: "Scan to View Store Details",
      standeeItems: "Drug Licence · Pharmacist Reg. & Photo · Weekly Stock",
      secFAQTitle: "UP FSDA Rule — Common Questions",
      secFAQSub: "Straight answers based on the compliance points required for retail and hospital pharmacies in Uttar Pradesh.",
      faqQ1: "Do medical stores have to sell medicines online or offer home delivery?",
      faqA1: "No. The rule is strictly for transparency of store information — not e-commerce. You do not need to take online orders or deliver medicines. Displaying verified licence, pharmacist, and weekly stock information publicly is sufficient.",
      faqQ2: "How often must the medicine stock list be updated?",
      faqA2: "Weekly. Using the built-in Admin Panel included with this website, your staff can toggle availability or update quantities in under two minutes and publish a fresh weekly update timestamp.",
      faqQ3: "What extra information is mandatory for hospital-premise pharmacies?",
      faqA3: "Pharmacies running inside hospital premises must also display each medicine's brand name, generic name, manufacturer company, purchase price (PTR — Price to Retailer), and patient selling price (PTC — Price to Consumer). Try the “Hospital (PTR/PTC)” switch at the top of this page to see it live.",
      faqQ4: "Where should the QR code and website link be placed?",
      faqA4: "At the billing counter in a clear, visible location so any customer can scan it on their phone and immediately inspect your licence, pharmacist details, and weekly medicine stock.",
      ftrDisclaimer: "Display-only public compliance portal. No online orders or payment processing. Sample demo data shown.",
      pitchKicker: "Get This Complete Website For Your Medical Store",
      btnWhatsApp: "WhatsApp: +91 73076 72926",
      certTitle: "Drug Licence Preview (Sample Layout)",
      adminTitle: "Store Owner Admin Panel",
      adminSub: "Live local preview — changes update the website immediately",
      searchPlaceholder: "Search brand, generic salt, or company...",
      allCategories: "All Categories",
      allStatus: "All Status",
      inStock: "In Stock",
      lowStock: "Low Stock",
      outStock: "Out of Stock",
      tabStore: "Store & Licence",
      tabPharm: "Pharmacist",
      tabStock: "Weekly Stock",
      pubTitle: "Ready to publish this week's stock?",
      pubSub: "Updates the public “Stock last updated” timestamp across the site.",
      btnPublish: "Publish Weekly Update",
      addMedTitle: "Add New Medicine",
      btnRestore: "Restore Sample Demo Data",
      btnDone: "Done",
    },
    hi: {
      demoLabel: "DigiWeb लाइव डेमो",
      modeRetail: "रिटेल स्टोर",
      modeHospital: "हॉस्पिटल (PTR/PTC)",
      btnAdmin: "एडमिन पैनल देखें",
      hdrSubRetail: "पब्लिक कम्पलायंस पोर्टल · सैंपल डेमो",
      hdrSubHospital: "हॉस्पिटल फार्मेसी पोर्टल · सैंपल डेमो",
      navLicence: "ड्रग लाइसेंस",
      navPharmacist: "फार्मासिस्ट",
      navStock: "साप्ताहिक स्टॉक",
      navQR: "काउंटर QR",
      navFAQ: "नियम FAQ",
      btnScanQR: "QR प्रिंट करें",
      heroModeTagRetail: "UP FSDA पब्लिक कम्पलायंस पोर्टल",
      heroModeTagHospital: "UP FSDA हॉस्पिटल फार्मेसी पोर्टल (PTR व PTC)",
      sampleBadge: "सैंपल डेमो डेटा",
      heroDesc: "बिलिंग काउंटर पर पूरी पारदर्शिता के लिए हमारे ड्रग लाइसेंस, नियुक्त फार्मासिस्ट की जानकारी और हर हफ्ते अपडेट किए गए दवाओं के स्टॉक की सार्वजनिक जानकारी।",
      heroBtnStock: "दवाओं का स्टॉक देखें",
      heroBtnLicence: "ड्रग लाइसेंस देखें",
      noDeliveryNote: "सिर्फ जानकारी दिखाने वाला पोर्टल: UP FSDA के नए नियम के तहत ऑनलाइन ऑर्डर या होम डिलीवरी ज़रूरी नहीं है।",
      dossierTitle: "कम्पलायंस स्नैपशॉट",
      lastUpdatedLabel: "स्टॉक पिछली बार अपडेट:",
      dlLicence: "ड्रग लाइसेंस (20B / 21B)",
      dlOwner: "लाइसेंस धारक (Owner)",
      dlPharmacist: "नियुक्त फार्मासिस्ट",
      dlReg: "UP फार्मेसी काउंसिल रजि.",
      dlStock: "दर्ज दवाइयाँ",
      dlHospital: "हॉस्पिटल PTR व PTC",
      dlHospitalVal: "सार्वजनिक सूचीबद्ध",
      editInAdmin: "एडमिन पैनल से विवरण बदलें →",
      secLicenceTitle: "ड्रग लाइसेंस और स्टोर मालिक का विवरण",
      secLicenceSub: "ग्राहकों और निरीक्षण अधिकारियों के लिए सार्वजनिक रूप से प्रदर्शित लाइसेंस नंबर और स्टोर मालिक की जानकारी।",
      btnViewCert: "सैंपल सर्टिफिकेट देखें",
      lStoreName: "मेडिकल स्टोर का नाम",
      lAddress: "पूरा पता",
      lOwner: "लाइसेंस धारक (Owner)",
      lPhone: "संपर्क नंबर",
      lHours: "खुलने का समय",
      samplePlaceholder: "सैंपल",
      lic20BDesc: "शेड्यूल C, C(1) और X के अतिरिक्त अन्य दवाओं की रिटेल बिक्री का लाइसेंस।",
      lic21BDesc: "शेड्यूल C और C(1) दवाओं की रिटेल बिक्री का लाइसेंस (शेड्यूल X को छोड़कर)।",
      licValid: "वैधता:",
      licAuthority: "जारीकर्ता:",
      secPharmTitle: "नियुक्त रजिस्टर्ड फार्मासिस्ट",
      secPharmSub: "दवा वितरण की देखरेख करने वाले योग्य फार्मासिस्ट का नाम, फोटो और UP फार्मेसी काउंसिल रजिस्ट्रेशन नंबर।",
      pharmPhotoNote: "एडमिन पैनल से असली फोटो अपलोड करें",
      pharmCouncil: "UP स्टेट फार्मेसी काउंसिल · सैंपल प्रोफाइल",
      pmRegLabel: "रजिस्ट्रेशन नंबर",
      pmDutyLabel: "ड्यूटी का समय",
      pmStatusLabel: "स्टेटस",
      pmActive: "नियुक्त व सक्रिय",
      btnUploadPharmPhoto: "असली फार्मासिस्ट फोटो लगाएँ",
      instantPreviewNote: "तुरंत इस स्क्रीन पर दिखेगा",
      secStockTitle: "हर हफ्ते अपडेटेड दवाओं का स्टॉक",
      secStockSubRetail: "साप्ताहिक अपडेटेड उपलब्ध दवाइयाँ खोजें। PTR और PTC कीमत देखने के लिए ऊपर ‘हॉस्पिटल (PTR/PTC)’ बटन दबाएँ।",
      secStockSubHospital: "हॉस्पिटल फार्मेसी के लिए अनिवार्य ब्रांड नाम, जेनेरिक नाम, निर्माता कंपनी, खरीद मूल्य (PTR) और मरीज मूल्य (PTC) सहित पूरा स्टॉक।",
      btnExportCSV: "CSV डाउनलोड",
      btnUpdateStock: "स्टॉक अपडेट करें",
      hcTitle: "हॉस्पिटल फार्मेसी पारदर्शिता मोड सक्रिय",
      hcDesc: "यहाँ हर दवा का ब्रांड नाम, जेनेरिक नाम, निर्माता कंपनी, खरीद मूल्य (PTR) और मरीज को बेचे जाने वाला मूल्य (PTC) दिखाया गया है। तारांकित (*) कीमतें केवल सैंपल डेमो हैं।",
      statTotalLbl: "कुल दवाइयाँ",
      statInLbl: "उपलब्ध",
      statLowLbl: "कम स्टॉक",
      statOutLbl: "स्टॉक खत्म",
      sampleMedNote: "सैंपल डेमो दवा सूची — एडमिन पैनल से बदलें",
      colBrand: "ब्रांड नाम",
      colGeneric: "जेनेरिक नाम",
      colCompany: "निर्माता कंपनी",
      colPack: "पैक",
      colPTR: "PTR (खरीद)*",
      colPTC: "PTC (मरीज)*",
      colStatus: "स्टॉक स्थिति",
      emptyMsg: "आपकी खोज से कोई दवाई मेल नहीं खाती।",
      btnResetFilters: "फ़िल्टर रीसेट करें",
      secQRTitle: "प्रिंट करने योग्य काउंटर QR स्टैंडी",
      secQRSub: "UP FSDA के अनुसार बिलिंग काउंटर पर वेबसाइट का लिंक और एक साफ़ QR कोड लगाना ज़रूरी है ताकि ग्राहक स्कैन करके तुरंत जानकारी देख सकें।",
      qrChk1: "आपकी वेबसाइट URL के लिए असली, स्कैन होने वाला ऑफ़लाइन QR कोड",
      qrChk2: "एक क्लिक में A5 एक्रिलिक स्टैंडी या स्टीकर प्रिंट करें",
      qrChk3: "लोकल प्रिंट शॉप के लिए हाई-रेज़ोल्यूशन PNG कार्ड डाउनलोड करें",
      qrChk4: "एडमिन पैनल में नाम या URL बदलते ही QR अपने-आप अपडेट होगा",
      qrLinkLbl: "पब्लिक वेबसाइट लिंक",
      btnCopy: "कॉपी",
      btnPrintStandee: "काउंटर स्टैंडी प्रिंट करें",
      btnDownloadQR: "PNG कार्ड डाउनलोड करें",
      standeeTop: "UP FSDA सार्वजनिक जानकारी",
      standeeScan: "जानकारी देखने के लिए स्कैन करें",
      standeeItems: "ड्रग लाइसेंस · फार्मासिस्ट फोटो व रजि. · साप्ताहिक स्टॉक",
      secFAQTitle: "UP FSDA नियम — आम सवाल",
      secFAQSub: "उत्तर प्रदेश के सभी छोटे-बड़े रिटेल मेडिकल स्टोर और हॉस्पिटल फार्मेसियों से जुड़े मुख्य सवालों के सीधे जवाब।",
      faqQ1: "क्या वेबसाइट से ऑनलाइन दवाई बेचना या होम डिलीवरी करना ज़रूरी है?",
      faqA1: "नहीं। इस नियम का उद्देश्य दवाओं की बिक्री में पारदर्शिता लाना है, ऑनलाइन ऑर्डर लेना नहीं। सिर्फ स्टोर, लाइसेंस, फार्मासिस्ट और स्टॉक की जानकारी दिखाना अनिवार्य है।",
      faqQ2: "दवाओं के स्टॉक की जानकारी कितनी बार अपडेट करनी होगी?",
      faqA2: "हर हफ्ते (Weekly)। साथ मिलने वाले आसान एडमिन पैनल से आपका स्टाफ 2 मिनट से भी कम समय में स्टॉक अपडेट करके नई तारीख पब्लिश कर सकता है।",
      faqQ3: "अस्पताल परिसर की फार्मेसियों के लिए क्या अतिरिक्त नियम है?",
      faqA3: "हॉस्पिटल फार्मेसी को हर दवा का ब्रांड नाम, जेनेरिक नाम, निर्माता कंपनी, खरीद मूल्य (PTR) और मरीज का मूल्य (PTC) भी सार्वजनिक करना होता है। इसे देखने के लिए ऊपर ‘हॉस्पिटल (PTR/PTC)’ बटन पर क्लिक करें।",
      faqQ4: "QR कोड कहाँ लगाना चाहिए?",
      faqA4: "दुकान के बिलिंग काउंटर पर एक साफ़ और स्पष्ट जगह पर, ताकि ग्राहक अपने फोन से स्कैन करके तुरंत पूरी जानकारी देख सकें।",
      ftrDisclaimer: "सिर्फ जानकारी दिखाने वाला पब्लिक कम्पलायंस पोर्टल। कोई ऑनलाइन ऑर्डर या पेमेंट नहीं। सैंपल डेमो डेटा प्रदर्शित।",
      pitchKicker: "अपने मेडिकल स्टोर के लिए यही पूरी वेबसाइट बनवाएँ",
      btnWhatsApp: "WhatsApp: +91 73076 72926",
      certTitle: "ड्रग लाइसेंस प्रीव्यू (सैंपल लेआउट)",
      adminTitle: "स्टोर ओनर एडमिन पैनल",
      adminSub: "लाइव लोकल प्रीव्यू — बदलाव तुरंत वेबसाइट पर दिखते हैं",
      searchPlaceholder: "ब्रांड, जेनेरिक साल्ट या कंपनी खोजें...",
      allCategories: "सभी कैटेगरी",
      allStatus: "सभी स्थिति",
      inStock: "उपलब्ध",
      lowStock: "कम स्टॉक",
      outStock: "स्टॉक खत्म",
      tabStore: "स्टोर व लाइसेंस",
      tabPharm: "फार्मासिस्ट",
      tabStock: "साप्ताहिक स्टॉक",
      pubTitle: "इस हफ्ते का स्टॉक पब्लिश करें?",
      pubSub: "वेबसाइट पर “स्टॉक पिछली बार अपडेट” की तारीख अपडेट हो जाएगी।",
      btnPublish: "साप्ताहिक अपडेट पब्लिश करें",
      addMedTitle: "नई दवाई जोड़ें",
      btnRestore: "सैंपल डेटा रीसेट करें",
      btnDone: "बंद करें",
    },
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return Object.assign(cloneDefault(), parsed, {
        store: Object.assign({}, DEFAULT_STATE.store, parsed.store || {}),
        pharmacist: Object.assign({}, DEFAULT_STATE.pharmacist, parsed.pharmacist || {}),
      });
    } catch {
      return cloneDefault();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("Storage full — remove large photo to save locally.");
    }
  }

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function t(key) {
    const pack = I18N[state.lang] || I18N.en;
    return pack[key] ?? I18N.en[key] ?? key;
  }

  function statusLabel(status) {
    if (status === "In Stock") return t("inStock");
    if (status === "Low Stock") return t("lowStock");
    return t("outStock");
  }

  function statusClass(status) {
    if (status === "In Stock") return "status-in";
    if (status === "Low Stock") return "status-low";
    return "status-out";
  }

  function shortUrl(url) {
    return String(url || "").replace(/^https?:\/\//i, "").replace(/\/$/, "");
  }

  function formatToday() {
    return new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  let state = loadState();
  const DEFAULT_AVATAR_SVG = document.getElementById("pharmPhotoContainer").innerHTML;

  function renderTranslations() {
    document.body.setAttribute("data-lang", state.lang);
    document.documentElement.lang = state.lang === "hi" ? "hi" : "en";
    document.getElementById("langLabel").textContent = state.lang === "hi" ? "English" : "हिन्दी";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      el.textContent = t(k);
    });

    document.getElementById("stockSearch").placeholder = t("searchPlaceholder");
    document.getElementById("hdrStoreSub").textContent =
      state.mode === "hospital" ? t("hdrSubHospital") : t("hdrSubRetail");
    document.getElementById("heroModeTag").textContent =
      state.mode === "hospital" ? t("heroModeTagHospital") : t("heroModeTagRetail");
    document.getElementById("stockSectionSub").textContent =
      state.mode === "hospital" ? t("secStockSubHospital") : t("secStockSubRetail");

    // Status filter labels
    const sf = document.getElementById("statusFilter");
    const curS = sf.value;
    sf.innerHTML = `
      <option value="all">${esc(t("allStatus"))}</option>
      <option value="In Stock">${esc(t("inStock"))}</option>
      <option value="Low Stock">${esc(t("lowStock"))}</option>
      <option value="Out of Stock">${esc(t("outStock"))}</option>
    `;
    sf.value = curS;
  }

  function renderMode() {
    document.body.setAttribute("data-mode", state.mode);
    document.getElementById("modeRetailBtn").classList.toggle("active", state.mode === "retail");
    document.getElementById("modeHospitalBtn").classList.toggle("active", state.mode === "hospital");
    document.getElementById("admMode").value = state.mode;
    renderTranslations();
  }

  function renderStoreAndPharmacist() {
    const s = state.store;
    const p = state.pharmacist;

    document.getElementById("hdrStoreName").textContent = s.name;
    document.getElementById("heroStoreTitle").textContent = s.name;
    document.getElementById("heroAddress").textContent = s.address;
    document.getElementById("heroUpdatedAt").textContent = state.lastUpdated;
    document.getElementById("stockUpdatedStamp").textContent = state.lastUpdated;

    document.getElementById("cardLicence").textContent = s.lic20B;
    document.getElementById("cardOwner").textContent = s.owner;
    document.getElementById("cardPharmacist").textContent = p.name;
    document.getElementById("cardReg").textContent = p.regNo;
    document.getElementById("cardMedCount").textContent = `${state.medicines.length} Items`;

    document.getElementById("licStoreName").textContent = s.name;
    document.getElementById("licAddress").textContent = s.address;
    document.getElementById("licOwner").textContent = s.owner;
    document.getElementById("licPhone").textContent = s.phone;
    document.getElementById("licHours").textContent = s.hours;
    document.getElementById("lic20B").textContent = s.lic20B;
    document.getElementById("lic21B").textContent = s.lic21B;
    document.getElementById("licValidity").textContent = s.validity;

    document.getElementById("pharmName").textContent = p.name;
    document.getElementById("pharmQual").textContent = p.qualification;
    document.getElementById("pharmReg").textContent = p.regNo;
    document.getElementById("pharmDuty").textContent = p.duty;

    const photoWrap = document.getElementById("pharmPhotoContainer");
    if (p.photo) {
      photoWrap.innerHTML = `<img src="${esc(p.photo)}" alt="Pharmacist ${esc(p.name)}" />`;
    } else {
      photoWrap.innerHTML = DEFAULT_AVATAR_SVG;
    }

    // Footer + Certificate modal
    document.getElementById("ftrStoreName").textContent = s.name;
    document.getElementById("ftrAddress").textContent = s.address;
    document.getElementById("ftrLicence").textContent = `Drug Licence (Sample): ${s.lic20B} · ${s.lic21B}`;
    document.getElementById("certOwner").textContent = s.owner;
    document.getElementById("certStore").textContent = s.name;
    document.getElementById("certAddr").textContent = s.address;
    document.getElementById("certNos").textContent = `${s.lic20B} / ${s.lic21B}`;
    document.getElementById("certValid").textContent = s.validity;

    // QR Standee
    document.getElementById("qrStoreName").textContent = s.name;
    document.getElementById("qrStoreAddr").textContent = s.shortAddress || s.address.split(",").slice(-2).join(", ").trim();
    document.getElementById("qrUrlPreview").value = s.url;
    document.getElementById("standeeUrlText").textContent = shortUrl(s.url);
    document.getElementById("standeeLicText").textContent = `DL: ${s.lic20B} / ${s.lic21B}`;
    document.getElementById("qrSvgWrap").innerHTML = window.DigiWebQR.toSVG(s.url, { size: 224, dark: "#0D211A", light: "#FFFFFF", quiet: 3 });
  }

  function populateCategoryFilter() {
    const sel = document.getElementById("categoryFilter");
    const prev = sel.value || "all";
    const cats = Array.from(new Set(state.medicines.map((m) => m.category))).sort();
    sel.innerHTML = `<option value="all">${esc(t("allCategories"))}</option>` + cats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    sel.value = cats.includes(prev) ? prev : "all";
  }

  function getFilteredMedicines() {
    const q = document.getElementById("stockSearch").value.trim().toLowerCase();
    const cat = document.getElementById("categoryFilter").value;
    const st = document.getElementById("statusFilter").value;
    const sort = document.getElementById("sortSelect").value;

    const rows = state.medicines.filter((m) => {
      const matchQ =
        !q ||
        m.brand.toLowerCase().includes(q) ||
        m.generic.toLowerCase().includes(q) ||
        m.company.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q);
      const matchCat = cat === "all" || m.category === cat;
      const matchSt = st === "all" || m.status === st;
      return matchQ && matchCat && matchSt;
    });

    const rank = { "In Stock": 0, "Low Stock": 1, "Out of Stock": 2 };
    rows.sort((a, b) => {
      if (sort === "status") return (rank[a.status] ?? 9) - (rank[b.status] ?? 9) || a.brand.localeCompare(b.brand);
      if (sort === "ptc-asc") return (a.ptc || 0) - (b.ptc || 0);
      if (sort === "ptc-desc") return (b.ptc || 0) - (a.ptc || 0);
      return a.brand.localeCompare(b.brand);
    });
    return rows;
  }

  function renderStock() {
    const all = state.medicines;
    const filtered = getFilteredMedicines();

    // Reconciled metrics across ALL listed medicines (always consistent!)
    const inCount = all.filter((m) => m.status === "In Stock").length;
    const lowCount = all.filter((m) => m.status === "Low Stock").length;
    const outCount = all.filter((m) => m.status === "Out of Stock").length;

    document.getElementById("statTotal").textContent = all.length;
    document.getElementById("statInStock").textContent = inCount;
    document.getElementById("statLowStock").textContent = lowCount;
    document.getElementById("statOutStock").textContent = outCount;
    document.getElementById("cardMedCount").textContent = `${all.length} Items`;

    document.getElementById("tableCountText").textContent =
      state.lang === "hi"
        ? `${all.length} में से ${filtered.length} दवाइयाँ दिख रही हैं`
        : `Showing ${filtered.length} of ${all.length} medicines`;

    const tbody = document.getElementById("stockTableBody");
    const mobileList = document.getElementById("mobileStockList");
    const empty = document.getElementById("stockEmpty");

    if (filtered.length === 0) {
      tbody.innerHTML = "";
      mobileList.innerHTML = "";
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    tbody.innerHTML = filtered
      .map(
        (m) => `
      <tr>
        <td>
          <span class="med-brand">${esc(m.brand)}</span>
          <span class="med-cat">${esc(m.category)}</span>
        </td>
        <td>${esc(m.generic)}</td>
        <td>${esc(m.company)}</td>
        <td class="mono">${esc(m.pack)}</td>
        <td class="col-hospital price-cell">₹${Number(m.ptr || 0).toFixed(2)}*</td>
        <td class="col-hospital price-cell price-ptc">₹${Number(m.ptc || 0).toFixed(2)}*</td>
        <td><span class="status-pill ${statusClass(m.status)}">${esc(statusLabel(m.status))}</span></td>
      </tr>`
      )
      .join("");

    mobileList.innerHTML = filtered
      .map(
        (m) => `
      <article class="ms-card">
        <div class="ms-top">
          <div>
            <div class="med-brand">${esc(m.brand)}</div>
            <div class="ms-generic">${esc(m.generic)}</div>
          </div>
          <span class="status-pill ${statusClass(m.status)}">${esc(statusLabel(m.status))}</span>
        </div>
        <div class="ms-meta">
          <span>${esc(m.company)}</span>
          <span class="mono">${esc(m.pack)}</span>
        </div>
        ${
          state.mode === "hospital"
            ? `<div class="ms-prices"><span>PTR: ₹${Number(m.ptr || 0).toFixed(2)}*</span><span class="accent-text">PTC: ₹${Number(m.ptc || 0).toFixed(2)}*</span></div>`
            : ""
        }
      </article>`
      )
      .join("");
  }

  function renderAdminForms() {
    const s = state.store;
    const p = state.pharmacist;
    document.getElementById("admMode").value = state.mode;
    document.getElementById("admStoreName").value = s.name;
    document.getElementById("admAddress").value = s.address;
    document.getElementById("admLic20B").value = s.lic20B;
    document.getElementById("admLic21B").value = s.lic21B;
    document.getElementById("admOwner").value = s.owner;
    document.getElementById("admValidity").value = s.validity;
    document.getElementById("admPhone").value = s.phone;
    document.getElementById("admHours").value = s.hours;
    document.getElementById("admUrl").value = s.url;

    document.getElementById("admPharmName").value = p.name;
    document.getElementById("admPharmQual").value = p.qualification;
    document.getElementById("admPharmReg").value = p.regNo;
    document.getElementById("admPharmDuty").value = p.duty;

    document.getElementById("admStockCount").textContent = state.medicines.length;
    document.getElementById("adminStockList").innerHTML = state.medicines
      .map(
        (m) => `
      <div class="adm-med-row">
        <div class="adm-med-info">
          <strong>${esc(m.brand)} (${esc(m.pack)})</strong>
          <span>${esc(m.generic)} · PTR ₹${Number(m.ptr || 0).toFixed(2)} / PTC ₹${Number(m.ptc || 0).toFixed(2)}</span>
        </div>
        <div class="adm-med-actions">
          <button type="button" class="status-pill status-cycle-btn ${statusClass(m.status)}" data-cycle-id="${m.id}" title="Click to change status">${esc(m.status)}</button>
          <button type="button" class="del-btn" data-del-id="${m.id}" aria-label="Delete ${esc(m.brand)}">×</button>
        </div>
      </div>`
      )
      .join("");
  }

  function renderAll() {
    renderMode();
    renderStoreAndPharmacist();
    populateCategoryFilter();
    renderStock();
    renderAdminForms();
  }

  // ========== DOWNLOAD PNG COUNTER STANDEE ==========
  function downloadStandeePNG() {
    const W = 900;
    const H = 1220;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // White background card
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#0B6E4F";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, W - 10, H - 10);

    // Emerald header
    ctx.fillStyle = "#0B6E4F";
    ctx.fillRect(0, 0, W, 190);

    // White medical cross tile
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(54, 48, 94, 94);
    ctx.fillStyle = "#0B6E4F";
    ctx.fillRect(88, 66, 26, 58);
    ctx.fillRect(72, 82, 58, 26);

    // Store Name & Address
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 40px 'Plus Jakarta Sans', Arial, sans-serif";
    ctx.fillText(state.store.name.slice(0, 28), 174, 92);
    ctx.font = "24px 'DM Sans', Arial, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fillText((state.store.shortAddress || state.store.address).slice(0, 42), 174, 134);

    // Eyebrow
    ctx.fillStyle = "#0B6E4F";
    ctx.font = "bold 22px monospace";
    ctx.textAlign = "center";
    ctx.fillText("UP FSDA PUBLIC INFORMATION", W / 2, 264);

    // Real QR rendered onto offscreen canvas
    const qrCanvas = document.createElement("canvas");
    window.DigiWebQR.drawToCanvas(qrCanvas, state.store.url, { px: 560, dark: "#0D211A", light: "#FFFFFF", quiet: 3 });
    ctx.strokeStyle = "#D9E3DD";
    ctx.lineWidth = 4;
    ctx.strokeRect(156, 304, 588, 588);
    ctx.drawImage(qrCanvas, 170, 318, 560, 560);

    // Scan headline
    ctx.fillStyle = "#11221B";
    ctx.font = "bold 42px 'Plus Jakarta Sans', Arial, sans-serif";
    ctx.fillText("Scan to View Store Details", W / 2, 964);

    ctx.fillStyle = "#4B5E56";
    ctx.font = "25px 'DM Sans', Arial, sans-serif";
    ctx.fillText("Drug Licence  •  Pharmacist Photo & Reg.  •  Weekly Stock", W / 2, 1018);

    ctx.fillStyle = "#6C7F77";
    ctx.font = "22px monospace";
    ctx.fillText(shortUrl(state.store.url).slice(0, 46), W / 2, 1072);

    // Footer bar
    ctx.fillStyle = "#F1F6F3";
    ctx.fillRect(10, 1126, W - 20, 84);
    ctx.fillStyle = "#11221B";
    ctx.font = "bold 23px monospace";
    ctx.fillText(`DL: ${state.store.lic20B} / ${state.store.lic21B}`, W / 2, 1176);

    const a = document.createElement("a");
    a.download = "counter-qr-standee.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
    showToast("Counter QR Standee PNG downloaded.");
  }

  function exportCSV() {
    const header =
      state.mode === "hospital"
        ? ["Brand Name", "Generic Name", "Manufacturer", "Category", "Pack", "PTR (Sample)", "PTC (Sample)", "Status"]
        : ["Brand Name", "Generic Name", "Manufacturer", "Category", "Pack", "Status"];

    const lines = [header.join(",")];
    state.medicines.forEach((m) => {
      const row =
        state.mode === "hospital"
          ? [m.brand, m.generic, m.company, m.category, m.pack, m.ptr, m.ptc, m.status]
          : [m.brand, m.generic, m.company, m.category, m.pack, m.status];
      lines.push(row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","));
    });

    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "medical-store-weekly-stock.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Weekly stock CSV downloaded.");
  }

  // ========== DRAWER & MODAL HELPERS ==========
  function openAdmin(tabId) {
    renderAdminForms();
    document.getElementById("adminDrawer").hidden = false;
    document.body.style.overflow = "hidden";
    if (tabId) activateTab(tabId);
  }

  function closeAdmin() {
    document.getElementById("adminDrawer").hidden = true;
    document.body.style.overflow = "";
  }

  function activateTab(tabId) {
    document.querySelectorAll(".dtab").forEach((b) => {
      const active = b.getAttribute("data-tab") === tabId;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".tab-pane").forEach((p) => {
      p.classList.toggle("active", p.id === tabId);
    });
  }

  // ========== EVENT LISTENERS ==========
  document.querySelectorAll("[data-mode-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.getAttribute("data-mode-btn");
      saveState();
      renderAll();
      showToast(state.mode === "hospital" ? "Hospital Pharmacy mode enabled (PTR & PTC visible)." : "Retail Medical Store mode enabled.");
    });
  });

  document.getElementById("langToggleBtn").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "hi" : "en";
    saveState();
    renderAll();
  });

  ["openAdminTop", "openAdminDossier", "openAdminMobile"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => {
      document.getElementById("mobileNav").hidden = true;
      openAdmin("tabStore");
    });
  });
  document.getElementById("openAdminPharmBtn").addEventListener("click", () => openAdmin("tabPharm"));
  document.getElementById("openAdminStockBtn").addEventListener("click", () => openAdmin("tabStock"));
  document.getElementById("closeAdminDrawer").addEventListener("click", closeAdmin);
  document.getElementById("doneAdminBtn").addEventListener("click", closeAdmin);

  document.getElementById("adminDrawer").addEventListener("click", (e) => {
    if (e.target.id === "adminDrawer") closeAdmin();
  });

  document.querySelectorAll(".dtab").forEach((b) => {
    b.addEventListener("click", () => activateTab(b.getAttribute("data-tab")));
  });

  // Mobile nav
  const menuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  menuBtn.addEventListener("click", () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    menuBtn.setAttribute("aria-expanded", isHidden ? "true" : "false");
  });
  mobileNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Certificate modal
  const certModal = document.getElementById("certModal");
  document.getElementById("openCertModalBtn").addEventListener("click", () => {
    certModal.hidden = false;
  });
  document.getElementById("closeCertModal").addEventListener("click", () => {
    certModal.hidden = true;
  });
  certModal.addEventListener("click", (e) => {
    if (e.target.id === "certModal") certModal.hidden = true;
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      certModal.hidden = true;
      closeAdmin();
    }
  });

  // Filters
  ["stockSearch", "categoryFilter", "statusFilter", "sortSelect"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderStock);
    document.getElementById(id).addEventListener("change", renderStock);
  });
  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    document.getElementById("stockSearch").value = "";
    document.getElementById("categoryFilter").value = "all";
    document.getElementById("statusFilter").value = "all";
    document.getElementById("sortSelect").value = "name";
    renderStock();
  });

  // QR Standee actions
  document.getElementById("copyUrlBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(state.store.url);
      showToast("Website link copied.");
    } catch {
      document.getElementById("qrUrlPreview").select();
      document.execCommand("copy");
      showToast("Website link copied.");
    }
  });
  document.getElementById("printStandeeBtn").addEventListener("click", () => window.print());
  document.getElementById("downloadQrBtn").addEventListener("click", downloadStandeePNG);
  document.getElementById("exportCsvBtn").addEventListener("click", exportCSV);

  // Admin: Save Store & Licence
  document.getElementById("storeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.mode = document.getElementById("admMode").value;
    state.store.name = document.getElementById("admStoreName").value.trim() || DEFAULT_STATE.store.name;
    state.store.address = document.getElementById("admAddress").value.trim() || DEFAULT_STATE.store.address;
    state.store.shortAddress = state.store.address.split(",").slice(-2).join(", ").trim();
    state.store.lic20B = document.getElementById("admLic20B").value.trim();
    state.store.lic21B = document.getElementById("admLic21B").value.trim();
    state.store.owner = document.getElementById("admOwner").value.trim();
    state.store.validity = document.getElementById("admValidity").value.trim();
    state.store.phone = document.getElementById("admPhone").value.trim();
    state.store.hours = document.getElementById("admHours").value.trim();
    const rawUrl = document.getElementById("admUrl").value.trim();
    if (rawUrl) state.store.url = rawUrl;
    saveState();
    renderAll();
    showToast("Store details & Counter QR updated live.");
  });

  // Admin: Save Pharmacist
  document.getElementById("pharmForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.pharmacist.name = document.getElementById("admPharmName").value.trim();
    state.pharmacist.qualification = document.getElementById("admPharmQual").value.trim();
    state.pharmacist.regNo = document.getElementById("admPharmReg").value.trim();
    state.pharmacist.duty = document.getElementById("admPharmDuty").value.trim();
    saveState();
    renderAll();
    showToast("Pharmacist details updated live.");
  });

  document.getElementById("admPharmPhoto").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.pharmacist.photo = String(reader.result || "");
      saveState();
      renderStoreAndPharmacist();
      showToast("Pharmacist photo updated.");
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("removePhotoBtn").addEventListener("click", () => {
    state.pharmacist.photo = "";
    saveState();
    renderStoreAndPharmacist();
    showToast("Default placeholder avatar restored.");
  });

  // Admin: Weekly Publish
  document.getElementById("publishWeeklyBtn").addEventListener("click", () => {
    state.lastUpdated = formatToday();
    saveState();
    renderStoreAndPharmacist();
    showToast(`Weekly stock published: ${state.lastUpdated}`);
  });

  // Admin: Add Medicine
  document.getElementById("addMedForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const nextId = state.medicines.reduce((max, m) => Math.max(max, m.id || 0), 0) + 1;
    state.medicines.unshift({
      id: nextId,
      brand: document.getElementById("newBrand").value.trim(),
      generic: document.getElementById("newGeneric").value.trim(),
      company: document.getElementById("newCompany").value.trim(),
      pack: document.getElementById("newPack").value.trim(),
      category: document.getElementById("newCategory").value,
      ptr: parseFloat(document.getElementById("newPTR").value) || 0,
      ptc: parseFloat(document.getElementById("newPTC").value) || 0,
      status: document.getElementById("newStatus").value,
    });
    e.target.reset();
    saveState();
    renderAll();
    showToast("Medicine added to stock list.");
  });

  // Admin: Cycle status / delete medicine
  document.getElementById("adminStockList").addEventListener("click", (e) => {
    const cycleBtn = e.target.closest("[data-cycle-id]");
    if (cycleBtn) {
      const id = Number(cycleBtn.getAttribute("data-cycle-id"));
      const item = state.medicines.find((m) => m.id === id);
      if (item) {
        const order = ["In Stock", "Low Stock", "Out of Stock"];
        item.status = order[(order.indexOf(item.status) + 1) % order.length];
        saveState();
        renderStock();
        renderAdminForms();
      }
      return;
    }
    const delBtn = e.target.closest("[data-del-id]");
    if (delBtn) {
      const id = Number(delBtn.getAttribute("data-del-id"));
      state.medicines = state.medicines.filter((m) => m.id !== id);
      saveState();
      renderAll();
      showToast("Medicine removed.");
    }
  });

  // Admin: Reset Demo
  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state = cloneDefault();
    renderAll();
    showToast("Sample demo data restored.");
  });

  renderAll();
})();
