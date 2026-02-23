// src/pages/voitures/ModifierVoiturePage.js
import React from 'react';
import { useParams } from 'react-router-dom';
import FormulaireVoiture from '../../composants/voitures/FormulaireVoiture';

const ModifierVoiturePage = () => {
  const { id } = useParams();

  return (
    <div>
      <h1 className="container" style={{ marginLeft: '25px' }}>Modifier une voiture</h1>
      <FormulaireVoiture mode="modifier" voitureId={id} />
    </div>
  );
};

export default ModifierVoiturePage;
