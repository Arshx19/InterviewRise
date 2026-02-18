import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function ResumeEditorView({ onSetView, alertBox }) {
    const { isAuthenticated, currentUser } = useAuth();
    const [formData, setFormData] = useState({
        fullName: '',
        email: currentUser?.email || '',
        phone: '',
        linkedin: '',
        summary: '',
        jobTitle: '',
        startDate: '',
        endDate: '',
        experience: '',
        degree: '',
        university: '',
        gpa: '',
        skills: '',
    });

    if (!isAuthenticated) {
        return (
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: '#ef4444' }}>
                Access Denied: Please log in to use the Resume Editor.
            </h1>
        );
    }

    const handleChange = (field) => (e) => {
        setFormData(prev => ({ ...prev, [field]: e.target.value }));
    };

    return (
        <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                Resume Editor: ATS-Friendly Template
            </h1>
            <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>
                Fill out the sections below. Remember to use quantifiable achievements and strong action verbs for experience entries.
            </p>

            <div className="card" style={{ background: '#fff', padding: '1.5rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {/* Section 1: Personal */}
                <section>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', borderBottom: '1px solid var(--gray-200)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
                        1. Personal & Summary
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
                        <input className="input" type="text" placeholder="Full Name" value={formData.fullName} onChange={handleChange('fullName')} />
                        <input className="input" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange('email')} />
                        <input className="input" type="tel" placeholder="Phone Number" value={formData.phone} onChange={handleChange('phone')} />
                        <input className="input" type="text" placeholder="LinkedIn Profile URL" value={formData.linkedin} onChange={handleChange('linkedin')} />
                    </div>
                    <textarea
                        className="input textarea"
                        placeholder="Professional Summary (3-5 compelling sentences)"
                        rows={4}
                        value={formData.summary}
                        onChange={handleChange('summary')}
                    />
                </section>

                {/* Section 2: Work Experience */}
                <section>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', borderBottom: '1px solid var(--gray-200)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
                        2. Work Experience
                    </h2>
                    <div style={{ background: 'var(--gray-50)', padding: '1rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--gray-200)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <input className="input" type="text" placeholder="Job Title, Company Name (e.g., Software Engineer, Google)" value={formData.jobTitle} onChange={handleChange('jobTitle')} />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                            <input className="input" type="text" placeholder="Start Date (MM/YYYY)" value={formData.startDate} onChange={handleChange('startDate')} />
                            <input className="input" type="text" placeholder="End Date (MM/YYYY or 'Present')" value={formData.endDate} onChange={handleChange('endDate')} />
                        </div>
                        <textarea
                            className="input textarea"
                            placeholder="Describe your key responsibilities and quantifiable achievements using bullet points."
                            rows={5}
                            value={formData.experience}
                            onChange={handleChange('experience')}
                        />
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-600)', fontSize: '0.875rem', textAlign: 'left' }}
                            onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
                            onMouseLeave={e => e.currentTarget.style.color = 'var(--gray-600)'}
                        >
                            Add Another Experience +
                        </button>
                    </div>
                </section>

                {/* Section 3: Education & Skills */}
                <section>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', borderBottom: '1px solid var(--gray-200)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
                        3. Education & Skills
                    </h2>
                    <div style={{ background: 'var(--gray-50)', padding: '1rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--gray-200)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <input className="input" type="text" placeholder="Degree & Field (e.g., B.Tech Computer Science)" value={formData.degree} onChange={handleChange('degree')} />
                        <input className="input" type="text" placeholder="University Name, City" value={formData.university} onChange={handleChange('university')} />
                        <input className="input" type="text" placeholder="GPA / Grade" value={formData.gpa} onChange={handleChange('gpa')} />
                        <textarea
                            className="input textarea"
                            placeholder="Technical Skills (e.g., Python, AWS, React, SQL, etc.)"
                            rows={2}
                            value={formData.skills}
                            onChange={handleChange('skills')}
                        />
                    </div>
                </section>

                {/* Action Buttons */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--gray-200)' }}>
                    <button
                        className="btn btn-primary"
                        style={{ flexGrow: 1 }}
                        onClick={() => alertBox('Feature Mock', 'AI is analyzing your content for keyword density and ATS compatibility.')}
                    >
                        Get AI Optimization Feedback
                    </button>
                    <button
                        className="btn btn-accent"
                        style={{ flexGrow: 1 }}
                        onClick={() => alertBox('Feature Mock', 'Resume saved successfully in your profile!')}
                    >
                        Save Resume
                    </button>
                    <button
                        className="btn btn-gray"
                        style={{ flexGrow: 1 }}
                        onClick={() => onSetView('resume')}
                    >
                        Exit Editor
                    </button>
                </div>
            </div>
        </div>
    );
}
