import React from 'react';

/** The play triangle. A media sign, so it never mirrors in Arabic. */
const PlayMark = ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.5 4.6v14.8L19.5 12z" /></svg>
);

export default PlayMark;
