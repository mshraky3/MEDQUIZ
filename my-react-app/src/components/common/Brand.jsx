import React from 'react';

// Inter Black's S and B as drawings, so the name never waits for a font.
const LETTERS = {
    S: ['666', 'M343 873Q248 873 177 844Q107 816 68 758Q29 699 28 608H216Q218 641 233 664Q248 687 275 699Q302 710 340 710Q372 710 393 703Q415 695 426 681Q437 667 437 649Q437 632 426 620Q416 607 392 597Q368 587 327 579L254 563Q158 542 102 493Q47 443 47 358Q47 289 84 237Q122 185 188 156Q254 126 341 126Q429 126 493 156Q558 186 593 239Q627 292 628 364H438Q436 328 412 308Q389 289 341 289Q311 289 291 296Q271 303 262 315Q253 328 253 344Q253 361 263 374Q273 387 295 397Q316 406 351 414L410 426Q470 439 513 460Q557 481 584 509Q612 537 625 572Q638 607 638 649Q638 721 602 771Q567 821 501 847Q435 873 343 873Z'],
    B: ['668', 'M47 864V136H362Q445 136 502 159Q559 181 587 222Q616 263 616 318Q616 358 599 391Q581 424 550 447Q518 469 476 477V485Q522 486 561 508Q599 530 622 568Q645 606 645 658Q645 717 614 764Q583 811 526 837Q469 864 390 864ZM244 707H337Q386 707 411 688Q437 668 437 632Q437 606 425 589Q413 571 391 562Q370 552 340 552H244ZM244 430H325Q351 430 371 422Q391 414 402 399Q413 383 413 361Q413 328 389 310Q365 292 328 292H244Z'],
};
const Letter = ({ of }) => (
    <svg className="sqb-letter" viewBox={`0 0 ${LETTERS[of][0]} 1000`} aria-hidden="true"><path fill="currentColor" d={LETTERS[of][1]} /></svg>
);

/** The name, with a play button inside the Q. Its size is the text size around it. */
export const Wordmark = ({ className = '' }) => (
    <span className={`sqb-name ${className}`.trim()} role="img" aria-label="SQB" dir="ltr">
        <Letter of="S" />
        <svg className="sqb-q" viewBox="0 0 212 236" aria-hidden="true">
            <circle cx="104" cy="112" r="84" fill="none" stroke="currentColor" strokeWidth="38" />
            <path className="sqb-play" d="M84 74v76l62-38z" />
            <path className="sqb-tail" d="M140 156l50 56" strokeWidth="34" strokeLinecap="round" />
        </svg>
        <Letter of="B" />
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
