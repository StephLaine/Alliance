import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './CourseCard.css';

const CourseCard = ({ title, icon, description, link = '/formations' }) => {
    const Icon = icon;
    return (
        <div className="course-card">
            <div className="course-icon">
                <Icon size={40} />
            </div>
            <h3 className="course-title">{title}</h3>
            <p className="course-desc">{description}</p>
            <Link to={link} className="course-btn">
                En savoir plus <ArrowRight size={16} />
            </Link>
        </div>
    );
};

export default CourseCard;
