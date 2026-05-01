import { useState, useEffect } from 'react';

let toastFn = null;

export function showToast(message, type = 'success') {
    if (toastFn) toastFn(message, type);
}

export default function Toast() {
    const [toasts, setToasts] = useState([]);

    useEffect(() => {
        toastFn = (message, type) => {
            const id = Date.now();
            setToasts(prev => [...prev, { id, message, type }]);
            setTimeout(() => {
                setToasts(prev => prev.filter(t => t.id !== id));
            }, 3000);
        };
    }, []);

    return (
        <div className="toast-container">
            {toasts.map(toast => (
                <div key={toast.id} className={`toast toast-${toast.type}`}>
                    <span>{toast.type === 'success' ? '✅' : '❌'}</span>
                    {toast.message}
                </div>
            ))}
        </div>
    );
}