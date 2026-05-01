import { Link } from 'react-router-dom';

export default function About() {
    return (
        <div className="about-page">
            {/* Hero */}
            <section className="about-hero">
                <div className="container">
                    <h1>Rreth NexWear</h1>
                    <p>Dyqani i modës moderne që bashkon stilin me cilësinë</p>
                </div>
            </section>

            {/* Story */}
            <section className="container about-section">
                <div className="about-grid">
                    <div className="about-content">
                        <h2>Historia jonë</h2>
                        <p>NexWear u themelua në vitin 2020 me një vizion të thjeshtë: t'u sjellë njerëzve veshje cilësore me çmime të arsyeshme. Filluat si një dyqan i vogël në Prishtinë, sot jemi platforma më e madhe e modës online në Kosovë.</p>
                        <p>Besojmë se çdo person meriton të ndihet mirë në atë që vesh. Prandaj ofrojmë koleksione të zgjedhura me kujdes nga brendet më të mira vendore dhe ndërkombëtare.</p>
                        <Link to="/shop" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
                            Shfleto Dyqanin
                        </Link>
                    </div>
                    <div className="about-image">
                        <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600" alt="NexWear Store" />
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="about-values">
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Vlerat tona</h2>
                    <div className="values-grid">
                        {[
                            { icon: '🏆', title: 'Cilësia', desc: 'Çdo produkt kalon kontrolle të rrepta cilësie para se të arrijë te ju.' },
                            { icon: '💚', title: 'Qëndrueshmëria', desc: 'Punojmë me furnitorë që respektojnë mjedisin dhe punëtorët.' },
                            { icon: '🚀', title: 'Inovacioni', desc: 'Vazhdimisht kërkojmë mënyra të reja për të përmirësuar shërbimin tonë.' },
                            { icon: '❤️', title: 'Klienti', desc: 'Kënaqësia juaj është prioriteti ynë kryesor në çdo hap.' },
                        ].map((v, i) => (
                            <div key={i} className="value-card">
                                <span className="value-icon">{v.icon}</span>
                                <h3>{v.title}</h3>
                                <p>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="about-stats">
                <div className="container">
                    {[
                        { num: '5,000+', label: 'Klientë të kënaqur' },
                        { num: '500+',   label: 'Produkte' },
                        { num: '50+',    label: 'Brande partnere' },
                        { num: '4.9★',   label: 'Vlerësim mesatar' },
                    ].map((s, i) => (
                        <div key={i} className="about-stat">
                            <strong>{s.num}</strong>
                            <span>{s.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Team */}
            <section className="container about-section">
                <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Ekipi ynë</h2>
                <div className="team-grid">
                    {[
                        { name: 'Artan Krasniqi', role: 'CEO & Themelues', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300' },
                        { name: 'Blerina Hoxha',  role: 'Drejtor Kreativ', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300' },
                        { name: 'Drin Berisha',   role: 'Menaxher Shitjesh', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300' },
                    ].map((m, i) => (
                        <div key={i} className="team-card">
                            <img src={m.img} alt={m.name} />
                            <h3>{m.name}</h3>
                            <p>{m.role}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}