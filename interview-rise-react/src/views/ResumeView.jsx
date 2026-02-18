export default function ResumeView({ onSetView }) {
    return (
        <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                Dedicated Resume Builder
            </h1>
            <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>
                Build and refine your professional resume with collaborative and AI feedback.
            </p>

            <div className="card" style={{ background: '#fff', padding: '1.5rem', border: '1px solid rgba(79,70,229,0.2)', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '1rem' }}>
                    Resume Editor & Download
                </h2>
                <p style={{ color: 'var(--gray-600)', marginBottom: '1rem' }}>
                    Follow the steps below to craft an ATS-friendly resume:
                </p>
                <ol style={{ listStyle: 'decimal', paddingLeft: '1.5rem', color: 'var(--gray-700)', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    <li>Enter Contact and Summary Information.</li>
                    <li>Add relevant Education details.</li>
                    <li>Input Work Experience and Projects (Use strong action verbs).</li>
                    <li>Submit for AI Review for keyword optimization.</li>
                </ol>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                    <button
                        onClick={() => onSetView('resume-editor')}
                        className="btn btn-accent"
                        style={{ flexGrow: 1 }}
                    >
                        Start/Edit Resume
                    </button>
                    <button className="btn btn-gray" style={{ flexGrow: 1 }}>
                        Download PDF
                    </button>
                </div>
                <p style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--gray-500)' }}>
                    Note: This is your dedicated resume tool. For general profile statistics, use the Profile button above.
                </p>
            </div>
        </div>
    );
}
