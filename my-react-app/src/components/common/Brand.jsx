import React from 'react';

/** The name, with a play button inside the Q. Its size is the text size around it. */
export const Wordmark = ({ className = '' }) => (
    <span className={`sqb-name ${className}`.trim()} role="img" aria-label="SQB" dir="ltr">
        <span aria-hidden="true">S</span>
        <svg viewBox="0 0 212 236" aria-hidden="true">
            <circle cx="104" cy="112" r="84" fill="none" stroke="currentColor" strokeWidth="38" />
            <path className="sqb-play" d="M84 74v76l62-38z" />
            <path className="sqb-tail" d="M140 156l50 56" strokeWidth="34" strokeLinecap="round" />
        </svg>
        <span aria-hidden="true">B</span>
    </span>
);

// The logo's book: question marks on one page, answers on the other.
const NODES = [
    [330, 118], [420, 84], [392, 176], [330, 232], [430, 252, 1], [368, 310, 1],
    [200, 118, 1], [112, 84], [140, 172, 1], [204, 232, 1], [98, 250, 1], [166, 310, 1],
];
const LINKS = [[0, 1], [0, 2], [2, 3], [2, 4], [3, 5], [4, 5], [1, 2], [6, 7], [6, 8], [8, 9], [8, 10], [9, 11], [10, 11], [7, 8]];

export const BrandBook = ({ className }) => (
    <svg className={className} viewBox="0 0 530 440" aria-hidden="true">
        <path d="M265 70C215 30 130 22 40 36v330c90-14 175-6 225 34 50-40 135-48 225-34V36C400 22 315 30 265 70z" fill="rgba(8, 20, 90, 0.45)" stroke="#fff" strokeWidth="10" strokeLinejoin="round" />
        <path d={LINKS.map(([a, b]) => `M${NODES[a][0]} ${NODES[a][1]}L${NODES[b][0]} ${NODES[b][1]}`).join('')} stroke="#8fa8ff" strokeWidth="4" />
        {NODES.map(([x, y, right], i) => (
            <g key={`${x}-${y}`} className={right ? 'bk-yes' : 'bk-ask'} style={{ '--i': i }}>
                <circle cx={x} cy={y} r="24" strokeWidth="4" />
                {right
                    ? <path d={`M${x - 9} ${y + 1}l7 8 13-16`} fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                    : <text x={x} y={y + 11} textAnchor="middle">?</text>}
            </g>
        ))}
        <path d="M300 118c-8-26-70-26-70 14 0 46 72 34 72 86 0 46-66 48-76 16M265 70v36M265 260v140" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
    </svg>
);
