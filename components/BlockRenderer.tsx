import React from 'react';
import { LPBlock, LPElement } from '../types';

interface BlockRendererProps {
  block: LPBlock;
  onSelectElement: (element: LPElement) => void;
  selectedElementId?: string;
  isEditor: boolean;
}

const ElementRenderer: React.FC<{
  element: LPElement;
  onSelectElement: (element: LPElement) => void;
  selectedElementId?: string;
}> = ({ element, onSelectElement, selectedElementId }) => {
  const isSelected = element.id === selectedElementId;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectElement(element);
  };

  const editableTags = ['h1', 'h2', 'h3', 'p', 'a', 'span', 'img'];
  const isEditable = editableTags.includes(element.tag);
  
  const outlineClass = isSelected ? 'outline outline-2 outline-offset-2 outline-indigo-500' : 'hover:outline hover:outline-1 hover:outline-dashed hover:outline-indigo-400';

  const props: any = {
    className: `${element.className || ''} ${isEditable ? outlineClass : ''}`,
    style: element.style,
    onClick: isEditable ? handleClick : undefined,
    ...element.attributes,
  };
  
  if (element.tag === 'img') {
    props.src = element.src;
    props.alt = element.alt;
    return React.createElement('img', props);
  }

  if (element.tag === 'a') {
    props.href = element.href;
  }

  const children = element.children?.map(child => (
    <ElementRenderer key={child.id} element={child} onSelectElement={onSelectElement} selectedElementId={selectedElementId} />
  )) || (element.text ? <span dangerouslySetInnerHTML={{ __html: element.text }} /> : null);

  return React.createElement(element.tag, props, children);
};


const BlockRenderer: React.FC<BlockRendererProps> = ({ block, onSelectElement, selectedElementId, isEditor }) => {
  let blockClassName = block.className || '';

  // In editor mode, remove fixed positioning from sticky CTA to prevent it from covering UI
  if (block.type === 'sticky-cta' && isEditor) {
    // We expect the children to have the fixed positioning classes
  } else if (block.type === 'sticky-cta' && !isEditor) {
     const navElement = block.children.find(c => c.tag === 'nav');
     if(navElement) {
        navElement.className = `${navElement.className || ''} fixed bottom-0 left-0 right-0 z-50`;
     }
  }


  const Tag = block.type === 'header' || block.type === 'footer' || block.type === 'main' ? block.type : 'div';

  return React.createElement(
    Tag,
    { className: blockClassName, style: block.style, ...block.attributes },
    block.children.map(element => (
      <ElementRenderer
        key={element.id}
        element={element}
        onSelectElement={onSelectElement}
        selectedElementId={selectedElementId}
      />
    ))
  );
};


export default BlockRenderer;
