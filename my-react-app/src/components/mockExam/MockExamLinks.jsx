import React from 'react';
import { useLocation } from 'react-router-dom';
import { LocaleLink as Link, useCopy } from '../../i18n';
import mockExamCopy from '../../i18n/copy/mockExam.js';
import { MOCKS, mockSize } from '../../utils/mockExam.js';
import { mockKeysForPath, mockPath } from '../../seo/mockExam.js';
import './MockExamLinks.css';

/** The "free mock exam" card on the exam and past-papers pages. */
const MockExamLinks = () => {
    const t = useCopy(mockExamCopy);
    const { pathname } = useLocation();
    const keys = mockKeysForPath(pathname);
    if (!keys.length) return null;

    return (
        <aside className="mock-links">
            {keys.map((key) => (
                <Link key={key} className="mock-links-card" to={mockPath(key)}>
                    <strong>{t.promoTitle(MOCKS[key].exam)}</strong>
                    <span>{t.promoBody(mockSize(key), MOCKS[key].minutes)}</span>
                </Link>
            ))}
        </aside>
    );
};

export default MockExamLinks;
