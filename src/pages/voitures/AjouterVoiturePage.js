// src/pages/voitures/AjouterVoiturePage.js
import React from 'react';
import FormulaireVoiture from '../../composants/voitures/FormulaireVoiture';

const AjouterVoiturePage = () => {
  return (
    <div>
       <h1 className="container" style={{ marginLeft: '25px' }}>Ajouter une voiture</h1>
      <FormulaireVoiture mode="ajouter" />
    </div>
  );
};

export default AjouterVoiturePage;
