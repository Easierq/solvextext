// export interface AccordionFeature {
//   number: string;
//   label: string;
// }

// export interface AccordionImage {
//   src: string;
//   alt: string;
//   /** "browser" gets a shadow/elevated treatment for screenshot mockups */
//   variant: "photo" | "browser";
// }

// export interface AccordionDetail {
//   heading: string;
//   features: AccordionFeature[];
//   ctaLabel: string;
//   ctaHref: string;
//   images: AccordionImage[];
// }

// export interface AccordionSubItem {
//   id: string;
//   title: string;
//   subtitle: string;
//   detail: AccordionDetail;
// }

// export interface AccordionCategory {
//   id: string;
//   title: string;
//   subtitle: string;
//   items: AccordionSubItem[];
// }

export interface AccordionFeature {
  number: string;
  label: string;
}

export interface AccordionImage {
  src: string;
  alt: string;
  /** "browser" gets a shadow/elevated treatment for screenshot mockups */
  variant: "photo" | "browser";
}

export interface AccordionDetail {
  heading: string;
  features: AccordionFeature[];
  ctaLabel: string;
  ctaHref: string;
  images: AccordionImage[];
}

export interface AccordionItem {
  id: string;
  title: string;
  subtitle: string;
  detail: AccordionDetail;
}
