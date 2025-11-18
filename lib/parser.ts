import { LPTemplate, LPBlock, LPElement } from '../types';

let idCounter = Date.now();
const generateId = (prefix: string) => `${prefix}-${idCounter++}`;

const convertNodeToElement = (node: Node): LPElement | null => {
  if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) {
    // This case is for mixed content, wrap text in a span
    return {
      id: generateId('span'),
      tag: 'span',
      text: node.textContent.trim(),
    };
  }

  if (node.nodeType !== Node.ELEMENT_NODE) {
    return null;
  }

  const htmlElement = node as HTMLElement;
  const tag = htmlElement.tagName.toLowerCase() as LPElement['tag'];
  
  const children: LPElement[] = [];
  let directTextContent = '';
  
  // Check if the element has only one text node child
  if (htmlElement.childNodes.length === 1 && htmlElement.childNodes[0].nodeType === Node.TEXT_NODE) {
      directTextContent = htmlElement.childNodes[0].textContent || '';
  } else {
    htmlElement.childNodes.forEach(childNode => {
        const childElement = convertNodeToElement(childNode);
        if (childElement) {
            children.push(childElement);
        }
    });
  }

  const element: LPElement = {
    id: generateId(tag),
    tag: tag,
    className: htmlElement.className || undefined,
  };
  
  if (children.length > 0) {
    element.children = children;
  } else if (directTextContent.trim()) {
    element.text = directTextContent.trim();
  }

  if (htmlElement.hasAttribute('style')) {
    // This is a simplification; a full style parser would be complex.
    const style: React.CSSProperties = {};
    for (let i = 0; i < htmlElement.style.length; i++) {
        const prop = htmlElement.style[i];
        // Convert kebab-case to camelCase for React
        const camelCaseProp = prop.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
        style[camelCaseProp as any] = htmlElement.style.getPropertyValue(prop);
    }
    element.style = style;
  }

  const attributes: Record<string, string> = {};
  for(let i=0; i < htmlElement.attributes.length; i++){
    const attr = htmlElement.attributes[i];
    if (attr.name !== 'class' && attr.name !== 'style' && attr.name !== 'src' && attr.name !== 'href' && attr.name !== 'alt') {
        attributes[attr.name] = attr.value;
    }
  }
  if (Object.keys(attributes).length > 0) {
    element.attributes = attributes;
  }

  if (tag === 'a' && htmlElement.hasAttribute('href')) {
    element.href = htmlElement.getAttribute('href')!;
  }
  if (tag === 'img') {
    element.src = htmlElement.getAttribute('src') || '';
    element.alt = htmlElement.getAttribute('alt') || '';
  }

  return element;
};

export const parseHtmlFragmentToElement = (htmlString: string, originalId: string, originalTag: LPElement['tag']): LPElement => {
    const parser = new DOMParser();
    // We parse it as a full document to ensure it's valid, then take the first element from the body.
    const doc = parser.parseFromString(htmlString, 'text/html');
    const firstElement = doc.body.firstChild;

    if (!firstElement || firstElement.nodeType !== Node.ELEMENT_NODE) {
        throw new Error("Invalid HTML fragment provided.");
    }

    const newElement = convertNodeToElement(firstElement);
    if (!newElement) {
        throw new Error("Could not convert HTML fragment to element.");
    }
    
    // Preserve the original ID to ensure it can be found and replaced in the data structure.
    newElement.id = originalId;

    return newElement;
}