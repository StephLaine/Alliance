import React from 'react';
import { Monitor, FileSpreadsheet, Users, PenTool, Database, Code } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import './Formations.css';

const courses = [
    {
        title: "Informatique Bureautique",
        icon: Monitor,
        description: "Pack Office complet (Word, Excel, PowerPoint, Outlook) et frappe clavier."
    },
    {
        title: "Comptabilité Informatisée",
        icon: FileSpreadsheet,
        description: "Maîtrise de QuickBooks, Sage 50 et introduction à la fiscalité haïtienne."
    },
    {
        title: "Technicien en Réseau",
        icon: Database,
        description: "Installation, configuration et maintenance de réseaux informatiques."
    },
    {
        title: "Développement Web",
        icon: Code,
        description: "Création de sites web modernes avec HTML5, CSS3 et JavaScript."
    },
    {
        title: "Graphisme",
        icon: PenTool,
        description: "Design visuel avec Photoshop, Illustrator et Canva."
    },
    {
        title: "Marketing Digital",
        icon: Users,
        description: "Gestion des réseaux sociaux et stratégies de vente en ligne."
    }
];

const Formations = () => {
    return (
        <div className="formations-page">
            <div className="page-header">
                <div className="container">
                    <h1>Nos Programmes de Formation</h1>
                    <p className="header-subtitle">Des cursus adaptés aux besoins du marché</p>
                </div>
            </div>

            <div className="container section">
                <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                    <h2 style={{ fontSize: '2rem', color: 'var(--color-text-light)' }}>Non disponible</h2>
                    <p style={{ marginTop: '1rem', color: 'var(--color-text-light)' }}>
                        Des cursus adaptés aux besoins du marché.
                    </p>
                </div>
                {/* 
                <div className="grid grid-3">
                    {courses.map((course, index) => (
                        <CourseCard
                            key={index}
                            title={course.title}
                            icon={course.icon}
                            description={course.description}
                        />
                    ))}
                </div>
                */}
            </div>

            <div className="section cta-section text-center">
                <div className="container">
                    <h2>Prêt à commencer ?</h2>
                    <p>Inscrivez-vous dès aujourd'hui pour la prochaine session.</p>
                    <a href="/contact" className="btn mt-md">S'inscrire Maintenant</a>
                </div>
            </div>
        </div>
    );
};

export default Formations;
