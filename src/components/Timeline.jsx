import React from 'react';
import { profile } from '../data/profile';

/**
 * Career progression: one entry per role, newest first, hung off a single
 * spine with the year on the left. Entries come from profile.career.
 */
const Timeline = () => {
    const roles = [...profile.career].sort((a, b) => b.year - a.year);

    return (
        <section className="timeline-section" aria-labelledby="timeline-title">
            <header className="section-header">
                <h2 id="timeline-title">Timeline</h2>
            </header>

            <ol className="timeline">
                {roles.map(role => (
                    <li key={`${role.year}-${role.title}`} className="timeline-entry">
                        <div className="spine">
                            <span className="year">{role.year}</span>
                        </div>
                        <div className="timeline-item">
                            <span className="item-title">{role.title}</span>
                            {role.org && <span className="item-org">{role.org}</span>}
                            {role.detail && <span className="item-detail">{role.detail}</span>}
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
};

export default Timeline;
