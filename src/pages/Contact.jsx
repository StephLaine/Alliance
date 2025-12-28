import React, { useState } from 'react';
import BranchCard from '../components/BranchCard';
import './Contact.css';

const branches = [
    {
        city: "Port-au-Prince",
        address: "123 Rue Pavée, Centre-Ville",
        phone: "+509 3700-1234 / 2222-0000",
        hours: "Lun - Sam : 8h00 - 17h00"
    },
    {
        city: "Delmas",
        address: "Delmas 33, en face de l'Eglise",
        phone: "+509 3800-4321 / 2811-1111",
        hours: "Lun - Sam : 7h30 - 18h00"
    },
    {
        city: "Pétion-Ville",
        address: "Angle Rue Lamarre et Magny",
        phone: "+509 3600-9988",
        hours: "Lun - Ven : 8h00 - 16h00"
    },
    {
        city: "Cap-Haïtien",
        address: "Rue 18 A, Centre-Ville",
        phone: "+509 4000-5555",
        hours: "Lun - Sam : 8h00 - 16h00"
    }
];

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted", formData);
        alert("Merci ! Votre message a été envoyé.");
        setFormData({ name: '', email: '', phone: '', message: '' });
    };

    return (
        <div className="contact-page">
            <div className="page-header">
                <div className="container">
                    <h1>Contactez-nous</h1>
                    <p className="header-subtitle">Retrouvez-nous ou envoyez-nous un message</p>
                </div>
            </div>

            <div className="container section">
                <h2 className="text-center mb-xl">Nos Succursales</h2>
                <div className="grid grid-2">
                    {branches.map(branch => (
                        <BranchCard key={branch.city} {...branch} />
                    ))}
                </div>
            </div>

            <div className="section bg-gray">
                <div className="container">
                    <div className="contact-form-wrapper">
                        <h2 className="text-center">Envoyez-nous un message</h2>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Nom complet</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Votre nom"
                                />
                            </div>

                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="exemple@email.com"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Téléphone</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+509..."
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Message</label>
                                <textarea
                                    name="message"
                                    required
                                    rows="5"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Je voudrais m'inscrire à..."
                                ></textarea>
                            </div>

                            <button type="submit" className="btn full-width">Envoyer le message</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
