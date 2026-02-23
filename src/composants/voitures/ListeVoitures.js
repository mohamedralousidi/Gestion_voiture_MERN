import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchVoitures, supprimerVoiture } from '../../redux/voituresSlice';
import { Link } from 'react-router-dom';
import { Table, Button, Spinner, Card, Alert } from 'react-bootstrap';
import ConfirmationModal from '../commun/ConfirmationModal';

const ListeVoitures = () => {
  const dispatch = useDispatch();
  const { voitures, loading, error } = useSelector(state => state.voitures);

  const [showModal, setShowModal] = useState(false);
  const [voitureToDelete, setVoitureToDelete] = useState(null);

  useEffect(() => {
    dispatch(fetchVoitures());
  }, [dispatch]);

  const handleDeleteClick = (voiture) => {
    setVoitureToDelete(voiture);
    setShowModal(true);
  };

  const handleConfirmDelete = () => {
    if (voitureToDelete) {
      dispatch(supprimerVoiture(voitureToDelete._id))
        .unwrap()
        .then(() => {
          dispatch(fetchVoitures());  // Recharger la liste après suppression réussie
        })
        .catch(() => {
          // Optionnel : gérer erreur suppression ici
          alert('Erreur lors de la suppression');
        });
    }
    setShowModal(false);
    setVoitureToDelete(null);
  };

  const handleCancelDelete = () => {
    setShowModal(false);
    setVoitureToDelete(null);
  };

  return (
    <div className="container mt-4">
      {/* Fil d’ariane */}
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/admin/voitures">Gestion des voitures</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Liste des voitures
          </li>
        </ol>
      </nav>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Liste des voitures</h2>
        <Link to="/admin/voitures/ajouter" className="btn btn-success">
          <i className="fas fa-plus me-2"></i>Ajouter une voiture
        </Link>
      </div>

      {loading && (
        <div className="text-center my-5">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      {error && (
        <Alert variant="danger">
          Une erreur s'est produite : {error}
        </Alert>
      )}

      {!loading && voitures.length === 0 && (
        <Alert variant="info">Aucune voiture disponible pour le moment.</Alert>
      )}

      {!loading && voitures.length > 0 && (
        <Card>
          <Card.Body>
            <Table responsive bordered hover className="align-middle text-center mb-0">
              <thead className="table-dark">
                <tr>
                  <th>Marque</th>
                  <th>Modèle</th>
                  <th>Année</th>
                  <th>Prix / jour (€)</th>
                  <th>Catégorie</th>
                  <th>Carburant</th>
                  <th>Populaire</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {voitures.map((voiture) => (
                  <tr key={voiture._id}>
                    <td>{voiture.marque}</td>
                    <td>{voiture.modele}</td>
                    <td>{voiture.annee}</td>
                    <td>{voiture.prixParJour.toFixed(2)}</td>
                    <td>{voiture.categorie}</td>
                    <td>{voiture.carburant}</td>
                    <td>{voiture.populaire ? 'Oui' : 'Non'}</td>
                    <td className="text-nowrap">
                      <Link to={`/admin/voitures/details/${voiture._id}`} className="btn btn-sm btn-info me-2">
                        <i className="fas fa-eye"></i>
                      </Link>
                      <Link to={`/admin/voitures/modifier/${voiture._id}`} className="btn btn-sm btn-primary me-2">
                        <i className="fas fa-edit"></i>
                      </Link>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDeleteClick(voiture)}
                      >
                        <i className="fas fa-trash-alt"></i>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}

      <ConfirmationModal
        show={showModal}
        title="Confirmation de suppression"
        body={`Voulez-vous vraiment supprimer la voiture ${voitureToDelete?.marque} ${voitureToDelete?.modele} ?`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
};

export default ListeVoitures;
