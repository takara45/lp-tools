import React, { useState } from 'react';
import { LPTemplate } from './types';
import TemplateLibrary from './components/TemplateLibrary';
import LPEditor from './components/LPEditor';
import { LP_TEMPLATES } from './constants';

const App: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<LPTemplate | null>(null);

  const handleSelectTemplate = (template: LPTemplate) => {
    // Create a deep copy to prevent mutation of the original template data
    setSelectedTemplate(JSON.parse(JSON.stringify(template)));
  };
  
  if (selectedTemplate) {
    return <LPEditor template={selectedTemplate} onBack={() => setSelectedTemplate(null)} />;
  }

  return <TemplateLibrary templates={LP_TEMPLATES} onSelectTemplate={handleSelectTemplate} />;
};

export default App;