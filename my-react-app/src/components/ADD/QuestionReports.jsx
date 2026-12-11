import React, { useState, useEffect } from 'react';
import Icon from '../common/Icon.jsx';
import axios from '../../utils/adminApi.js';
import AdminLayout from './AdminLayout.jsx';
import Globals from '../../global.js';

const API = Globals.URL;

const STATUS_LABELS = {
    pending: { label: 'Pending', color: 'var(--fg-b45309)', bg: 'var(--bg-b45309-a133)' },
    reviewed_correct: { label: 'Confirmed Correct', color: 'var(--fg-166534)', bg: 'var(--bg-166534-a133)' },
    reviewed_corrected: { label: 'Accepted', color: 'var(--fg-0e7490)', bg: 'var(--bg-0e7490-a133)' },
};

const QuestionReports = () => {
    const [reports, setReports] = useState([]);
    const [contributors, setContributors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [resolving, setResolving] = useState(null); // id of report being resolved
    const [editState, setEditState] = useState({}); // { [id]: { newAnswer, adminNote } }

    const fetchReports = async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await axios.get(`${API}/api/question-reports`);
            setReports(res.data.reports || []);
            // Secondary table: the review list must still work if this one fails.
            axios.get(`${API}/api/question-reports/contributors`)
                .then((r) => setContributors(r.data.contributors || []))
                .catch((e) => console.error('[QuestionReports] contributors error:', e));
        } catch (err) {
            const msg = err?.response?.data?.message || err?.message || 'Unknown error';
            setError(`Failed to load reports: ${msg}`);
            console.error('[QuestionReports] fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchReports(); }, []);

    const handleResolve = async (id, action) => {
        const state = editState[id] || {};
        if (action === 'corrected' && !state.newAnswer?.trim()) {
            alert('Please enter the new correct answer before submitting.');
            return;
        }
        setResolving(id);
        try {
            await axios.put(`${API}/api/question-reports/${id}/resolve`, {
                action,
                new_correct_option: action === 'corrected' ? state.newAnswer.trim() : undefined,
                admin_note: state.adminNote?.trim() || undefined,
            });
            await fetchReports();
        } catch {
            alert('Failed to resolve report. Please try again.');
        } finally {
            setResolving(null);
        }
    };

    const updateEdit = (id, field, value) => {
        setEditState((prev) => ({
            ...prev,
            [id]: { ...(prev[id] || {}), [field]: value },
        }));
    };

    const pending = reports.filter((r) => r.status === 'pending');
    const resolved = reports.filter((r) => r.status !== 'pending');

    return (
        <AdminLayout bare>
            <div style={{ minHeight: 'calc(100vh - 60px)', background: 'transparent', color: 'var(--fg-0f172a)' }}>
            <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 16px' }}>
                <h1 style={{ fontSize: 24, marginBottom: 8 }}><Icon name="flag" size={16} /> Question Reports</h1>
                <p style={{ color: 'var(--text-light)', marginBottom: 32 }}>
                    Review questions reported by users. Resolve each report and an email will be sent to the reporter.
                </p>

                {loading && <p style={{ color: 'var(--text-light)' }}>Loading...</p>}
                {error && (
                    <div style={{ background: 'var(--bg-fef2f2)', border: '1px solid var(--line-fecaca)', borderRadius: 8, padding: 16, marginBottom: 24 }}>
                        <p style={{ color: 'var(--fg-b91c1c)', margin: '0 0 8px 0' }}>{error}</p>
                        <p style={{ color: 'var(--text-light)', fontSize: 12, margin: '0 0 12px 0' }}>API: {API || 'VITE_API not set'}</p>
                        <button onClick={fetchReports} style={{ background: 'var(--bg-fecaca)', color: 'var(--fg-7f1d1d)', border: 'none', borderRadius: 6, padding: '6px 14px', cursor: 'pointer' }}>
                            Retry
                        </button>
                    </div>
                )}

                {!loading && !error && (
                    <>
                        {contributors.length > 0 && (
                            <details style={{ ...cardStyle, marginBottom: 32 }}>
                                <summary style={{ cursor: 'pointer', fontWeight: 700 }}>
                                    Contributors ({contributors.length})
                                </summary>
                                <div style={{ overflowX: 'auto', marginTop: 12 }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                                        <thead>
                                            <tr>
                                                {['Student', 'Sent', 'Accepted', 'Not accepted', 'Waiting', 'Last report'].map((h) => (
                                                    <th key={h} style={thStyle}>{h}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {contributors.map((c) => (
                                                <tr key={c.user_id}>
                                                    <td style={tdStyle}>{c.user_email}</td>
                                                    <td style={tdStyle}>{c.sent}</td>
                                                    <td style={tdStyle}>{c.accepted}</td>
                                                    <td style={tdStyle}>{c.not_accepted}</td>
                                                    <td style={tdStyle}>{c.pending}</td>
                                                    <td style={tdStyle}>{new Date(c.last_report_at).toLocaleDateString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </details>
                        )}

                        {/* Pending Reports */}
                        <section style={{ marginBottom: 48 }}>
                            <h2 style={{ fontSize: 18, color: 'var(--fg-b45309)', marginBottom: 16 }}>
                                Pending ({pending.length})
                            </h2>
                            {pending.length === 0 && (
                                <p style={{ color: 'var(--text-light)' }}>No pending reports.</p>
                            )}
                            {pending.map((report) => {
                                const edit = editState[report.id] || {};
                                return (
                                    <div key={report.id} style={cardStyle}>
                                        <div style={cardHeader}>
                                            <span style={{ color: 'var(--text-light)', fontSize: 13 }}>
                                                Report #{report.id} · {new Date(report.created_at).toLocaleDateString()} · {report.question_type}
                                            </span>
                                            <span style={{ background: 'var(--bg-f59e0b-a133)', color: 'var(--fg-b45309)', fontSize: 12, padding: '2px 10px', borderRadius: 20 }}>
                                                Pending
                                            </span>
                                        </div>

                                        <p style={{ fontWeight: 600, margin: '12px 0 6px 0' }}>{report.question_text}</p>

                                        <div style={optionsGrid}>
                                            {['option1', 'option2', 'option3', 'option4'].map((opt) => report[opt] && (
                                                <span key={opt} style={{
                                                    ...optionTag,
                                                    background: report[opt] === report.correct_option ? '#166534' : '#f5f8fd',
                                                    color: report[opt] === report.correct_option ? '#ffffff' : '#0f172a',
                                                    border: report[opt] === report.correct_option ? '1px solid #166534' : '1px solid #d4deee',
                                                }}>
                                                    {report[opt] === report.correct_option ? <Icon name="check" size={13} /> : null} {report[opt]}
                                                </span>
                                            ))}
                                        </div>

                                        {report.reason && (
                                            <div style={reasonBox}>
                                                <span style={{ color: 'var(--text-light)', fontSize: 12 }}>User's reason: </span>
                                                <span style={{ fontSize: 14 }}>{report.reason}</span>
                                            </div>
                                        )}

                                        <p style={{ fontSize: 13, color: 'var(--text-light)', margin: '8px 0 4px 0' }}>
                                            Reported by: <strong style={{ color: 'var(--fg-0f172a)' }}>{report.user_email}</strong>
                                        </p>

                                        <div style={{ marginTop: 16, borderTop: '1px solid var(--border-color)', paddingTop: 16 }}>
                                            <label style={labelStyle}>Admin note (optional)</label>
                                            <input
                                                style={inputStyle}
                                                placeholder="Add a note..."
                                                value={edit.adminNote || ''}
                                                onChange={(e) => updateEdit(report.id, 'adminNote', e.target.value)}
                                            />

                                            <div style={{ display: 'flex', gap: 12, marginTop: 12, flexWrap: 'wrap' }}>
                                                {/* Option 1: Question is correct */}
                                                <button
                                                    style={{ ...actionBtn, background: '#166534', color: '#ffffff' }}
                                                    disabled={resolving === report.id}
                                                    onClick={() => handleResolve(report.id, 'correct')}
                                                >
                                                    {resolving === report.id ? 'Saving...' : <><Icon name="check" size={14} /> Question is Correct</>}
                                                </button>

                                                {/* Option 2: Correct the answer */}
                                                <div style={{ flex: 1, minWidth: 240 }}>
                                                    <input
                                                        style={{ ...inputStyle, marginBottom: 8 }}
                                                        placeholder="New correct answer..."
                                                        value={edit.newAnswer || ''}
                                                        onChange={(e) => updateEdit(report.id, 'newAnswer', e.target.value)}
                                                    />
                                                    <button
                                                        style={{ ...actionBtn, background: '#0e7490', color: '#ffffff', width: '100%' }}
                                                        disabled={resolving === report.id}
                                                        onClick={() => handleResolve(report.id, 'corrected')}
                                                    >
                                                        {resolving === report.id ? 'Saving...' : <><Icon name="pen" size={14} /> Apply Correction</>}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </section>

                        {/* Resolved Reports */}
                        <section>
                            <h2 style={{ fontSize: 18, color: 'var(--text-light)', marginBottom: 16 }}>
                                Resolved ({resolved.length})
                            </h2>
                            {resolved.length === 0 && (
                                <p style={{ color: 'var(--text-light)' }}>No resolved reports yet.</p>
                            )}
                            {resolved.map((report) => {
                                const statusInfo = STATUS_LABELS[report.status] || { label: report.status, color: 'var(--text-light)', bg: '#5b677922' };
                                return (
                                    <div key={report.id} style={{ ...cardStyle, opacity: 0.75 }}>
                                        <div style={cardHeader}>
                                            <span style={{ color: 'var(--text-light)', fontSize: 13 }}>
                                                Report #{report.id} · {new Date(report.created_at).toLocaleDateString()} · {report.user_email}
                                            </span>
                                            <span style={{ background: statusInfo.bg, color: statusInfo.color, fontSize: 12, padding: '2px 10px', borderRadius: 20 }}>
                                                {statusInfo.label}
                                            </span>
                                        </div>
                                        <p style={{ fontWeight: 600, margin: '10px 0 6px 0', fontSize: 14 }}>{report.question_text}</p>
                                        {report.status === 'reviewed_corrected' && report.new_correct_option && (
                                            <p style={{ fontSize: 13, color: 'var(--text-light)', margin: '4px 0' }}>
                                                Changed: <span style={{ color: 'var(--fg-b91c1c)', textDecoration: 'line-through' }}>{report.old_correct_option}</span>
                                                {' → '}
                                                <span style={{ color: 'var(--fg-166534)', fontWeight: 700 }}>{report.new_correct_option}</span>
                                            </p>
                                        )}
                                        {report.admin_note && (
                                            <p style={{ fontSize: 13, color: 'var(--text-light)', margin: '4px 0' }}>Note: {report.admin_note}</p>
                                        )}
                                    </div>
                                );
                            })}
                        </section>
                    </>
                )}
            </div>
            </div>
        </AdminLayout>
    );
};

// ── Styles ──────────────────────────────────────────────────
const cardStyle = {
    background: 'var(--surface)',
    border: '1px solid var(--border-color)',
    borderRadius: 10,
    padding: 20,
    marginBottom: 16,
};

const cardHeader = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
};

const optionsGrid = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
    margin: '8px 0',
};

const optionTag = {
    fontSize: 13,
    padding: '4px 12px',
    borderRadius: 6,
};

const thStyle = {
    textAlign: 'left',
    padding: '6px 8px',
    borderBottom: '1px solid var(--border-color)',
    color: 'var(--text-light)',
    whiteSpace: 'nowrap',
};

const tdStyle = {
    padding: '6px 8px',
    borderBottom: '1px solid var(--border-color)',
};

const reasonBox = {
    background: 'var(--surface-2)',
    border: '1px solid var(--border-color)',
    borderRadius: 6,
    padding: '8px 12px',
    margin: '10px 0 4px 0',
    fontSize: 14,
};

const labelStyle = {
    display: 'block',
    fontSize: 13,
    color: 'var(--text-light)',
    marginBottom: 6,
};

const inputStyle = {
    width: '100%',
    background: 'var(--surface-2)',
    border: '1px solid var(--border-color)',
    borderRadius: 6,
    color: 'var(--fg-0f172a)',
    padding: '8px 12px',
    fontSize: 14,
    boxSizing: 'border-box',
};

const actionBtn = {
    border: 'none',
    borderRadius: 8,
    padding: '9px 18px',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
};

export default QuestionReports;
