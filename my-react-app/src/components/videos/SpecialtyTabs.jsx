// The specialties as a row of buttons; the open one is filled in. Two across on
// a phone, one row on anything wider.
import React, { useEffect, useRef } from 'react';
import Icon from '../common/Icon.jsx';
import './study.css';

export default function SpecialtyTabs({ items, value, onChange, label }) {
    const list = useRef(null);

    // Where the row swipes sideways, the open tab is brought into view (the page itself stays put).
    useEffect(() => {
        const row = list.current;
        const on = row?.querySelector('[aria-selected="true"]');
        if (!on || row.scrollWidth <= row.clientWidth) return;
        const a = on.getBoundingClientRect();
        const b = row.getBoundingClientRect();
        if (a.left < b.left || a.right > b.right) row.scrollLeft += a.left - b.left - (b.width - a.width) / 2;
    }, [value, items.length]);

    // Arrow keys move between tabs, as the tab pattern asks.
    const onKeyDown = (e) => {
        const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const way = getComputedStyle(list.current).direction === 'rtl' ? -step : step;
        const at = items.findIndex((x) => x.id === value);
        const to = (at + way + items.length) % items.length;
        onChange(items[to].id);
        list.current.children[to].focus();
    };

    return (
        <div className="spec-switch" role="tablist" aria-label={label} ref={list} onKeyDown={onKeyDown}>
            {items.map((x) => (
                <button
                    type="button"
                    role="tab"
                    key={x.id}
                    aria-selected={x.id === value}
                    tabIndex={x.id === value ? 0 : -1}
                    title={x.title}
                    onClick={() => onChange(x.id)}
                >
                    <Icon name={x.icon} size={22} aria-hidden="true" />
                    <span className="tab-name">{x.label}</span>
                    {x.note && <small>{x.note}</small>}
                </button>
            ))}
        </div>
    );
}
