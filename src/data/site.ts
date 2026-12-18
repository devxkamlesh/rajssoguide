export const SITE = {
  name: "Raj SSO Guide",
  url: "https://rajssoidguide.in",
  domain: "rajssoidguide.in",
  locale: "en_IN",
  // Date the steps below were last checked against sso.rajasthan.gov.in.
  lastChecked: "2026-12-18",
  lastCheckedLabel: "18 December 2026",
  ogImage: "/images/og-sso-id-guide.png",
  author: {
    name: "Kamlesh Choudhary",
    url: "https://devxkamlesh.com",
  },
  email: "editorial@rajssoidguide.in",
};

/** Official pages on the government portal. Every guide links to these. */
export const OFFICIAL = {
  portal: "https://sso.rajasthan.gov.in/",
  signin: "https://sso.rajasthan.gov.in/signin",
  register: "https://sso.rajasthan.gov.in/register",
  forgotId: "https://sso.rajasthan.gov.in/forgotsd",
  forgotPassword: "https://sso.rajasthan.gov.in/forgot",
  helpdesk: "https://sso.rajasthan.gov.in/helpdesk",
  emitra: "https://emitra.rajasthan.gov.in/",
  janAadhaar: "https://janaadhaar.rajasthan.gov.in/",
  smsNumber: "9223166166",
  smsId: "RJ SSO",
  smsPassword: "RJ SSO PASSWORD",
  cmHelpline: "181",
};

export const NAV = [
  { label: "SSO ID", href: "/" },
  { label: "SSO ID Login", href: "/sso-id-login/" },
  { label: "Registration", href: "/sso-id-registration/" },
  { label: "Forgot SSO ID", href: "/forgot-sso-id/" },
  { label: "Helpdesk", href: "/contact/" },
];

export const DISCLAIMER =
  "Raj SSO Guide is an independent help site. It is not run by, or connected to, the Government of Rajasthan or DoIT&C. We never ask for your SSO ID, password or OTP. Log in and register only on sso.rajasthan.gov.in.";

/**
 * District RajSSO helpdesks, copied from the official list at
 * https://sso.rajasthan.gov.in/helpdesk (checked 18 December 2026).
 */
export const DISTRICT_HELPDESKS: { district: string; phone: string; email: string }[] = [
  { district: "Ajmer", phone: "0141-2929201", email: "sso.ajmer@rajasthan.gov.in" },
  { district: "Alwar", phone: "0141-2929202", email: "sso.alw@rajasthan.gov.in" },
  { district: "Balotra", phone: "0141-2929203", email: "sso.balotra@rajasthan.gov.in" },
  { district: "Banswara", phone: "0141-2929204", email: "sso.banswara@rajasthan.gov.in" },
  { district: "Baran", phone: "0141-2929205", email: "sso.baran@rajasthan.gov.in" },
  { district: "Barmer", phone: "0141-2929206", email: "sso.barmer@rajasthan.gov.in" },
  { district: "Beawar", phone: "0141-2929207", email: "sso.beawar@rajasthan.gov.in" },
  { district: "Bharatpur", phone: "0141-2929208", email: "sso.bharatp@rajasthan.gov.in" },
  { district: "Bhilwara", phone: "0141-2929209", email: "sso.bhilwara@rajasthan.gov.in" },
  { district: "Bikaner", phone: "0141-2929210", email: "sso.bikaner@rajasthan.gov.in" },
  { district: "Bundi", phone: "0141-2929211", email: "sso.bundi@rajasthan.gov.in" },
  { district: "Chittorgarh", phone: "0141-2929212", email: "sso.chittor@rajasthan.gov.in" },
  { district: "Churu", phone: "0141-2929213", email: "sso.churu@rajasthan.gov.in" },
  { district: "Dausa", phone: "0141-2929214", email: "sso.dausa@rajasthan.gov.in" },
  { district: "Deeg", phone: "0141-2929216", email: "sso.deeg@rajasthan.gov.in" },
  { district: "Dholpur", phone: "0141-2929217", email: "sso.dholpur@rajasthan.gov.in" },
  { district: "Didwana-Kuchaman", phone: "0141-2929215", email: "sso.dk@rajasthan.gov.in" },
  { district: "Dungarpur", phone: "0141-2929218", email: "sso.dungarp@rajasthan.gov.in" },
  { district: "Hanumangarh", phone: "0141-2929219", email: "sso.hanumang@rajasthan.gov.in" },
  { district: "Jaipur", phone: "0141-2928239", email: "sso.jaipur@rajasthan.gov.in" },
  { district: "Jaisalmer", phone: "0141-2929220", email: "sso.jaisalm@rajasthan.gov.in" },
  { district: "Jalore", phone: "02973-64027", email: "sso.jalore@rajasthan.gov.in" },
  { district: "Jhalawar", phone: "0141-2929222", email: "sso.jhalawar@rajasthan.gov.in" },
  { district: "Jhunjhunu", phone: "0141-2929223", email: "sso.jhunjhun@rajasthan.gov.in" },
  { district: "Jodhpur", phone: "0141-2929224", email: "sso.jodhpur@rajasthan.gov.in" },
  { district: "Karauli", phone: "0141-2929225", email: "sso.karauli@rajasthan.gov.in" },
  { district: "Khairthal-Tijara", phone: "0141-2929226", email: "sso.khairthal@rajasthan.gov.in" },
  { district: "Kota", phone: "0141-2929227", email: "sso.kota@rajasthan.gov.in" },
  { district: "Kotputli-Behror", phone: "0141-2929228", email: "sso.kotputli.b@rajasthan.gov.in" },
  { district: "Nagaur", phone: "0141-2929229", email: "sso.nagaur@rajasthan.gov.in" },
  { district: "Pali", phone: "0141-2929230", email: "sso.pali@rajasthan.gov.in" },
  { district: "Phalodi", phone: "0141-2929231", email: "sso.phalodi@rajasthan.gov.in" },
  { district: "Pratapgarh", phone: "0141-2929232", email: "sso.pratapg@rajasthan.gov.in" },
  { district: "Rajsamand", phone: "0141-2929233", email: "sso.rajsaman@rajasthan.gov.in" },
  { district: "Salumbar", phone: "0141-2929234", email: "sso.salumbar@rajasthan.gov.in" },
  { district: "Sawai Madhopur", phone: "0141-2929238", email: "sso.sawaim@rajasthan.gov.in" },
  { district: "Sikar", phone: "0141-2929235", email: "sso.sikar@rajasthan.gov.in" },
  { district: "Sirohi", phone: "0141-2929236", email: "sso.sirohi@rajasthan.gov.in" },
  { district: "Sri Ganganagar", phone: "0141-2929237", email: "sso.gangan@rajasthan.gov.in" },
  { district: "Tonk", phone: "0141-2929239", email: "sso.tonk@rajasthan.gov.in" },
  { district: "Udaipur", phone: "0141-2929240", email: "sso.udaipur@rajasthan.gov.in" },
];

export type Faq = { q: string; a: string };
