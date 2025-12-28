import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';
import './BranchCard.css';

const BranchCard = ({ city, address, phone, hours }) => {
    return (
        <div className="branch-card">
            <h3 className="branch-city">{city}</h3>
            <div className="branch-info">
                <div className="info-item">
                    <MapPin className="info-icon" size={20} />
                    <span>{address}</span>
                </div>
                <div className="info-item">
                    <Phone className="info-icon" size={20} />
                    <span>{phone}</span>
                </div>
                <div className="info-item">
                    <Clock className="info-icon" size={20} />
                    <span>{hours}</span>
                </div>
            </div>
        </div>
    );
};

export default BranchCard;
