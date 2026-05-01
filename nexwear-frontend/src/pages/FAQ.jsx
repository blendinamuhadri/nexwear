import { useState } from 'react';

const faqs = [
    { q: 'Si mund të bëj një porosi?', a: 'Shfletoni produktet, shtoni në shportë dhe ndiqni hapat e checkout. Duhet të keni llogari për të porositur.' },
    { q: 'Sa kohë zgjat dorëzimi?', a: 'Dorëzimi brenda Prishtinës bëhet brenda 24 orëve. Për qytetet tjera të Kosovës 2-3 ditë pune.' },
    { q: 'A ofrohet dorëzim falas?', a: 'Po! Çdo porosi mbi 50€ ka dorëzim falas. Për porositë nën 50€, tarifa e dorëzimit është 3.99€.' },
    { q: 'Si mund të kthej një produkt?', a: 'Keni 14 ditë nga marrja e produktit për të bërë kthim. Produkti duhet të jetë i papërdorur dhe me etiketë.' },
    { q: 'Cilat janë metodat e pagesës?', a: 'Pranojmë pagesa me kartë krediti/debiti (Visa, Mastercard) dhe pagesë në dorëzim (cash on delivery).' },
    { q: 'Si mund të ndjek porosinë time?', a: 'Hyni në llogarinë tuaj dhe shkoni te "Porositë e mia" për të parë statusin e porosisë.' },
    { q: 'A mund të ndryshoj ose anuloj porosinë?', a: 'Mund të anuloni porosinë brenda 1 ore nga kryerja. Kontaktoni support-in tonë menjëherë.' },
    { q: 'Si të kontaktoj support-in?', a: 'Na dërgoni email në info@nexwear.com ose na telefononi në +383 44 000 000. Jemi disponibël 9:00-18:00.' },
];

export default function FAQ() {
    const [open, setOpen] = useState(null);

    return (
        <div>
            <section className="about-hero">
                <div className="container">
                    <h1>Pyetjet e Shpeshta</h1>
                    <p>Gjeni përgjigjet për pyetjet më të zakonshme</p>
                </div>
            </section>

            <div className="container" style={{ maxWidth: 800, padding: '4rem 1.5rem' }}>
                <div className="faq-list">
                    {faqs.map((faq, i) => (
                        <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
                            <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                                <span>{faq.q}</span>
                                <span className="faq-icon">{open === i ? '−' : '+'}</span>
                            </button>
                            {open === i && (
                                <div className="faq-answer">
                                    <p>{faq.a}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="faq-contact">
                    <h3>Nuk gjetet përgjigjen?</h3>
                    <p>Kontaktoni ekipin tonë të support-it</p>
                    <a href="/contact" className="btn btn-primary">Na Kontaktoni</a>
                </div>
            </div>
        </div>
    );
}