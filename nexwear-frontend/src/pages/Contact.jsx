import { useState } from 'react';

export default function Contact() {
    const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setForm({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="contact-page">
            <section className="about-hero">
                <div className="container">
                    <h1>Na Kontaktoni</h1>
                    <p>Jemi këtu për t'ju ndihmuar — 24/7</p>
                </div>
            </section>

            <div className="container contact-container">
                {/* Info */}
                <div className="contact-info">
                    <h2>Informacioni i kontaktit</h2>
                    <div className="contact-items">
                        {[
                            { icon: '📍', title: 'Adresa', val: 'Rruga UCK 42, Prishtinë, Kosovë' },
                            { icon: '📞', title: 'Telefoni', val: '+383 44 000 000' },
                            { icon: '✉️', title: 'Email', val: 'info@nexwear.com' },
                            { icon: '🕐', title: 'Orari', val: 'E Hënë – E Shtunë: 9:00 – 18:00' },
                        ].map((item, i) => (
                            <div key={i} className="contact-item">
                                <span className="contact-icon">{item.icon}</span>
                                <div>
                                    <h4>{item.title}</h4>
                                    <p>{item.val}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="social-links">
                        <h3>Na ndiqni</h3>
                        <div className="socials">
                            <a href="#" className="social-btn">Instagram</a>
                            <a href="#" className="social-btn">Facebook</a>
                            <a href="#" className="social-btn">TikTok</a>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="contact-form-wrap">
                    <h2>Dërgoni mesazh</h2>
                    {submitted ? (
                        <div className="alert alert-success" style={{ padding: '2rem', textAlign: 'center' }}>
                            <h3>✅ Mesazhi u dërgua!</h3>
                            <p>Do t'ju kontaktojmë brenda 24 orëve.</p>
                            <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => setSubmitted(false)}>
                                Dërgo mesazh tjetër
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Emri</label>
                                    <input type="text" placeholder="Emri juaj" value={form.name}
                                        onChange={e => setForm({...form, name: e.target.value})} required />
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input type="email" placeholder="email@example.com" value={form.email}
                                        onChange={e => setForm({...form, email: e.target.value})} required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Subjekti</label>
                                <input type="text" placeholder="Çfarë dëshironi të diskutoni?" value={form.subject}
                                    onChange={e => setForm({...form, subject: e.target.value})} required />
                            </div>
                            <div className="form-group">
                                <label>Mesazhi</label>
                                <textarea rows={6} placeholder="Shkruani mesazhin tuaj..." value={form.message}
                                    onChange={e => setForm({...form, message: e.target.value})} required />
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                                Dërgo Mesazhin →
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}