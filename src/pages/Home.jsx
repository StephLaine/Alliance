import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor, FileSpreadsheet, Users, ChevronRight } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-content">
                    <h1>Alliance Informatique</h1>
                    <p className="hero-subtitle">
                        Le centre d'excellence pour votre avenir numérique en Haïti.
                        Formations pratiques, certifications reconnues et insertion professionnelle.
                    </p>
                    <div className="hero-actions">
                        <Link to="/contact" className="btn btn-lg">S'inscrire maintenant</Link>
                        <Link to="/about" className="btn-outline">Découvrir l'institut</Link>
                    </div>
                </div>
            </section>

            {/* Featured Courses */}
            <section className="section bg-gray">
                <div className="container">
                    <h2 className="text-center section-title">Nos Formations Phares</h2>
                    <div className="grid grid-3">
                        <CourseCard
                            title="Informatique de Bureau"
                            icon={Monitor}
                            description="Maîtrisez Word, Excel, PowerPoint et les outils essentiels pour le bureau."
                        />
                        <CourseCard
                            title="Comptabilité Informatisée"
                            icon={FileSpreadsheet}
                            description="Gérez les finances avec QuickBooks, Sage et Excel avancé."
                        />
                        <CourseCard
                            title="Compétences Numériques"
                            icon={Users}
                            description="Navigation, sécurité en ligne et outils collaboratifs pour tous."
                        />
                    </div>
                    <div className="text-center mt-lg">
                        <Link to="/formations" className="link-arrow">
                            Voir toutes les formations <ChevronRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section">
                <div className="container">
                    <div className="grid grid-2 items-center">
                        <div className="feature-text">
                            <h2>Pourquoi choisir Alliance Informatique ?</h2>
                            <ul className="feature-list">
                                <li>✅ <strong>Expertise Reconnue</strong> : Plus de 10 ans d'expérience dans la formation.</li>
                                <li>✅ <strong>Pédagogie Active</strong> : 80% de pratique pour une maîtrise réelle.</li>
                                <li>✅ <strong>Certificats Valides</strong> : Reconnus par les employeurs en Haïti.</li>
                                <li>✅ <strong>Horaires Flexibles</strong> : Cours le matin, midi, soir et week-end.</li>
                            </ul>
                        </div>
                        <div className="feature-box">
                            <h3>Votre réussite commence ici</h3>
                            <p>Rejoignez des milliers d'étudiants qui ont transformé leur carrière grâce à nos programmes.</p>
                            <Link to="/contact" className="btn mt-md">Contactez-nous</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
