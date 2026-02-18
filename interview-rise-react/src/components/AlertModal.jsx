export default function AlertModal({ title, message, onClose }) {
    return (
        <div
            className="modal-backdrop alert-mode"
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div
                id="alert-modal"
                style={{
                    background: '#fff',
                    borderRadius: '0.75rem',
                    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
                    padding: '2rem',
                    width: '90%',
                    maxWidth: '384px',
                    margin: '0 auto',
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <h2 id="alert-title" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.75rem' }}>
                    {title}
                </h2>
                <p id="alert-message" style={{ color: 'var(--gray-700)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                    {message}
                </p>
                <button
                    onClick={onClose}
                    className="btn btn-primary btn-full"
                >
                    OK
                </button>
            </div>
        </div>
    );
}
