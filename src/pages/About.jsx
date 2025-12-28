import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <div className="page-header">
                <div className="container">
                    <h1>À Propos de Nous</h1>
                </div>
            </div>

            <div className="container section">
                <div className="grid grid-2">
                    <div className="about-text">
                        <h2>Qui sommes-nous ?</h2>
                        <p>
                            Alliance Informatique est une institution de référence en Haïti, dédiée à l'enseignement
                            des technologies de l'information et des compétences numériques depuis plus de 10 ans.
                            Notre engagement est de fournir une formation de qualité, accessible et adaptée aux besoins du marché du travail local et international.
                        </p>
                        <p className="mt-md">
                            Nous formons des professionnels compétents, capables de s'adapter aux évolutions technologiques rapides de notre époque.
                        </p>
                    </div>
                    <div className="about-image-placeholder">
                        {/* Placeholder for an image */}
                        <div className="img-placeholder">Image de l'institution</div>
                    </div>
                </div>
            </div>

            <div className="section bg-blue text-white">
                <div className="container">
                    <div className="grid grid-3 text-center">
                        <div className="mission-box">
                            <h3>Notre Mission</h3>
                            <p>Démocratiser l'accès au savoir numérique en Haïti à travers des formations pratiques et innovantes.</p>
                        </div>
                        <div className="mission-box">
                            <h3>Notre Vision</h3>
                            <p>Devenir le leader national dans la formation professionnelle technologique et l'insertion des jeunes.</p>
                        </div>
                        <div className="mission-box">
                            <h3>Nos Valeurs</h3>
                            <p>Excellence, Intégrité, Innovation, et Accessibilité pour tous nos étudiants.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
