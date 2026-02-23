// src/pages/voitures/VoitureDetailsPage.js
import React from 'react';
import { useParams } from 'react-router-dom';
import VoitureDetails from '../../composants/voitures/VoitureDetails';

const VoitureDetailsPage = () => {
  const { id } = useParams();

  return (
    <div>
      {/* <h1>Détails de la voiture</h1> */}
      <VoitureDetails voitureId={id} />
    </div>
  );
};

export default VoitureDetailsPage;
