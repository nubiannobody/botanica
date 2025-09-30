import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/layout/Layout';
import PlantDetail from '../components/plants/PlantDetail';
import { getPlantById } from '../data/plants';

const PlantDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const plant = id ? getPlantById(id) : undefined;

  if (!plant) {
    return (
      <Layout>
        <div className="pt-28 pb-20 text-center">
          <h1 className="font-serif text-3xl text-earth-800 mb-4">Plant Not Found</h1>
          <p className="text-earth-600 mb-6">
            The plant you're looking for doesn't exist or has been removed.
          </p>
          <button 
            onClick={() => navigate('/plants')}
            className="text-primary-600 font-medium underline"
          >
            Back to Plant Collection
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Helmet>
        <title>{`${plant.name} | Botanica`}</title>
        <meta name="description" content={plant.description} />
      </Helmet>

      <div className="pt-28">
        <PlantDetail plant={plant} onBack={() => navigate('/plants')} />
      </div>
    </Layout>
  );
};

export default PlantDetailPage;