import { LPElement } from '../types';

const styleObjectToString = (style: React.CSSProperties | undefined): string => {
    if (!style) return '';
    return Object.entries(style)
        .map(([key, value]) => {
            const kebabKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
            return `${kebabKey}: ${value};`;
        })
        .join(' ');
};

const attributesObjectToString = (attributes: Record<string, string> | undefined): string => {
    if (!attributes) return '';
    return Object.entries(attributes)
        .map(([key, value]) => `${key}="${value}"`)
        .join(' ');
};

export const elementToHtml = (element: LPElement, pretty: boolean = false, indentLevel: number = 0): string => {
    const indent = pretty ? '  '.repeat(indentLevel) : '';
    const { tag, children, text, ...props } = element;
    
    const attrs = [
        props.className ? `class="${props.className}"` : '',
        props.href ? `href="${props.href}"` : '',
        props.src ? `src="${props.src}"` : '',
        props.alt ? `alt="${props.alt}"` : '',
        props.style ? `style="${styleObjectToString(props.style)}"` : '',
        props.attributes ? attributesObjectToString(props.attributes) : '',
    ].filter(Boolean).join(' ');

    const openingTag = `${indent}<${tag}${attrs ? ' ' + attrs : ''}>`;
    const closingTag = `</${tag}>`;
    const selfClosingTags = ['img'];

    if (selfClosingTags.includes(tag)) {
        return `${openingTag}${pretty ? '\n' : ''}`;
    }

    const content = children 
        ? (pretty ? '\n' : '') + children.map(child => elementToHtml(child, pretty, indentLevel + 1)).join('') + (pretty ? indent : '')
        : text || '';
    
    return `${openingTag}${content}${closingTag}${pretty ? '\n' : ''}`;
};
