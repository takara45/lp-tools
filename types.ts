export interface LPElement {
  id: string;
  tag: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'a' | 'span' | 'img' | 'div' | 'nav' | 'footer' | 'header' | 'main' | 'section';
  text?: string;
  src?: string;
  alt?: string;
  className?: string;
  href?: string;
  style?: React.CSSProperties;
  children?: LPElement[];
  attributes?: Record<string, string>;
}

export interface LPBlock {
  id: string;
  type: string; // e.g., 'header', 'hero', 'faq', 'sticky-cta'
  className?: string;
  style?: React.CSSProperties;
  children: LPElement[];
  attributes?: Record<string, string>;
}

export interface LPTemplate {
  id: string;
  name: string;
  thumbnail: string;
  blocks: LPBlock[];
}
