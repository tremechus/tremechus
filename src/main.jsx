import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// While developing, report content mistakes in the browser console as you edit.
if (import.meta.env.DEV) {
    import('./data/checkContent').then(({ checkContent }) => {
        const { errors, warnings } = checkContent();
        warnings.forEach(w => console.warn(`[content] ${w}`));
        errors.forEach(e => console.error(`[content] ${e}`));
    });
}

createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
