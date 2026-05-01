export default function Returns() {
    return (
        <div>
            <section className="about-hero">
                <div className="container">
                    <h1>Politika e Kthimeve</h1>
                    <p>Kthime të lehta brenda 14 ditëve</p>
                </div>
            </section>

            <div className="container" style={{ maxWidth: 800, padding: '4rem 1.5rem' }}>
                <div className="returns-content">
                    {[
                        {
                            icon: '📦',
                            title: '1. Kushtet e kthimit',
                            items: [
                                'Produkti duhet të kthehet brenda 14 ditëve nga data e marrjes',
                                'Produkti duhet të jetë i papërdorur dhe në gjendje origjinale',
                                'Etiketa dhe paketimi duhet të jenë të paprekura',
                                'Produktet e zbritjes nuk kthehen',
                            ]
                        },
                        {
                            icon: '🔄',
                            title: '2. Procesi i kthimit',
                            items: [
                                'Kontaktoni support-in tonë duke specifikuar arsyen e kthimit',
                                'Merrni numrin e autorizimit të kthimit (RMA)',
                                'Paketoni produktin me kujdes dhe dërgojeni në adresën tonë',
                                'Rimbursimi bëhet brenda 5-7 ditëve pune',
                            ]
                        },
                        {
                            icon: '💳',
                            title: '3. Rimbursimi',
                            items: [
                                'Rimbursimet bëhen në metodën origjinale të pagesës',
                                'Tarifa e dorëzimit nuk rimbursohet (përveç nëse produkti është i defektuar)',
                                'Rimbursimet me kartë mund të zgjassin 5-10 ditë pune',
                            ]
                        },
                        {
                            icon: '⚠️',
                            title: '4. Produkte të parikthyeshme',
                            items: [
                                'Produktet e zbritjes dhe ofertat speciale',
                                'Produkte të personalizuara',
                                'Produkte higjenike (çorape, të brendshme)',
                                'Produkte të dëmtuara nga përdoruesi',
                            ]
                        },
                    ].map((section, i) => (
                        <div key={i} className="returns-section">
                            <h2><span>{section.icon}</span> {section.title}</h2>
                            <ul>
                                {section.items.map((item, j) => (
                                    <li key={j}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    <div className="returns-contact">
                        <h3>Keni pyetje?</h3>
                        <p>Kontaktoni ekipin tonë: <strong>info@nexwear.com</strong> ose <strong>+383 44 000 000</strong></p>
                    </div>
                </div>
            </div>
        </div>
    );
}