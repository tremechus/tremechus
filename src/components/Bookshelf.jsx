import React, { useLayoutEffect, useRef, useState } from 'react';
import { shelves, bookKinds } from '../data/accomplishments';
import { bookId } from './books';

// Spine heights cycle through these so a shelf looks hand-stacked, not uniform.
const HEIGHTS = [212, 192, 226, 200, 184, 218, 196];
// Spines are made taller when needed so the title always fits: roughly this
// many pixels per character, plus room for the bands at each end.
const PX_PER_CHAR = 9.5;
const SPINE_PADDING = 52;

const spineHeight = (text, i) =>
    Math.max(HEIGHTS[i % HEIGHTS.length], Math.ceil(text.length * PX_PER_CHAR + SPINE_PADDING));

const spineOf = book => book.spine || book.title || '';
const kindOf = book => (bookKinds[book.kind] ? book.kind : 'hand');
const kindLabel = book => bookKinds[kindOf(book)].label;

// Opening choreography, in ms: the closed book flies off the shelf, then opens.
const FLY_MS = 280;
const OPEN_MS = 340;
const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

// Closing runs the same steps in reverse, a little quicker.
const FOLD_MS = 260;
const RETURN_MS = 240;

/**
 * Accomplishments as a bookshelf: one shelf per era, one book per
 * accomplishment. Hovering a spine slides it off the shelf; clicking pulls it
 * out and opens it in a dialog.
 */
const Bookshelf = () => {
    const [open, setOpen] = useState(null);
    const dialogRef = useRef(null);
    const originRef = useRef(null);
    const spineRef = useRef(null);
    const closing = useRef(false);

    // Open the dialog and run the animation before the browser paints, so the
    // finished spread never flashes on screen first.
    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        if (!open || !dialog || dialog.open) return;
        dialog.showModal();
        animateOpen(dialog, originRef.current);
    }, [open]);

    const pull = (book, spine) => {
        spineRef.current = spine;
        originRef.current = spine.getBoundingClientRect();
        setOpen(book);
    };

    // Every way of closing (button, backdrop, Escape) comes through here, so the
    // book always folds shut and flies back to the shelf before the dialog goes.
    const close = async () => {
        const dialog = dialogRef.current;
        if (!dialog?.open || closing.current) return;
        closing.current = true;
        try {
            await animateClose(dialog, spineRef.current);
        } finally {
            // The book is now sitting exactly where the spine is, so swap them
            // with no fade in between.
            if (spineRef.current) spineRef.current.style.transition = 'none';
            dialog.close();
        }
    };

    const onCancel = e => {
        e.preventDefault();
        close();
    };

    const onClosed = () => {
        closing.current = false;
        setOpen(null);
        const spine = spineRef.current;
        // Give the spine its transitions back once it is visible again.
        requestAnimationFrame(() => requestAnimationFrame(() => spine && (spine.style.transition = '')));
    };

    return (
        <section className="shelf-section" aria-labelledby="shelf-title">
            <header className="section-header">
                <h2 id="shelf-title">Accomplishments</h2>
                <p className="shelf-legend">
                    {Object.entries(bookKinds).map(([kind, { legend }]) => (
                        <span key={kind} className={`legend-${kind}`}>
                            {legend}
                        </span>
                    ))}
                </p>
            </header>

            <div className="bookcase">
                {shelves.map((shelf, s) => (
                    <div key={shelf.label} className="shelf">
                        <h3 className="shelf-label">{shelf.label}</h3>
                        <ul className="shelf-books">
                            {shelf.books.map((book, i) => (
                                <li key={`${i}-${spineOf(book)}`}>
                                    <button
                                        type="button"
                                        className={`book book-${kindOf(book)} book-size-${book.size || 2}${
                                            open === book ? ' is-pulled' : ''
                                        }`}
                                        style={{ '--h': `${spineHeight(spineOf(book), i)}px` }}
                                        onClick={e => pull(book, e.currentTarget)}
                                        data-book={bookId(s, i)}
                                        aria-haspopup="dialog"
                                        aria-label={`${book.title}. ${kindLabel(book)}.`}
                                    >
                                        <span className="book-spine-title">{spineOf(book)}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <dialog
                ref={dialogRef}
                className="book-dialog"
                aria-labelledby="book-title"
                onClose={onClosed}
                onCancel={onCancel}
                onClick={e => e.target === dialogRef.current && close()}
            >
                {open && <OpenBook book={open} onClose={close} />}
            </dialog>
        </section>
    );
};

/**
 * The book leaves the shelf closed, showing its front cover, flies to the
 * centre of the screen, then opens. The cover and the left page are separate
 * pieces: the cover lifts off the right page until it is edge-on, then the left
 * page carries on the swing from edge-on down to flat. On narrow screens, where
 * the pages stack, the closed book flies out and the cover simply fades away.
 */
function animateOpen(dialog, from) {
    if (!from || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const book = dialog.querySelector('.open-book');
    const cover = dialog.querySelector('.book-cover');
    const leftPage = dialog.querySelector('.page-left');
    const extras = dialog.querySelectorAll('.book-close, .book-crease');
    const stacked = window.matchMedia('(max-width: 860px)').matches;

    // Line the cover up with the spine on the shelf, then let it grow into place.
    const target = cover.getBoundingClientRect();
    const dx = from.left + from.width / 2 - (target.left + target.width / 2);
    const dy = from.top + from.height / 2 - (target.top + target.height / 2);
    const sx = from.width / target.width;
    const sy = from.height / target.height;

    book.style.transformOrigin = stacked ? '50% 50%' : '75% 50%';
    book.animate(
        [{ transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` }, { transform: 'none' }],
        { duration: FLY_MS, easing: EASE, fill: 'backwards' },
    );

    const half = OPEN_MS / 2;

    if (stacked) {
        cover.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, delay: FLY_MS, fill: 'backwards' });
        return;
    }

    // First half of the swing: the cover lifts from flat to edge-on.
    cover.animate(
        [
            { opacity: 1, transform: 'rotateY(0deg)' },
            { opacity: 1, transform: 'rotateY(-90deg)' },
        ],
        { duration: half, delay: FLY_MS, easing: 'cubic-bezier(0.45, 0, 1, 1)', fill: 'backwards' },
    );

    // Second half: the left page comes down from edge-on to flat.
    leftPage.animate([{ transform: 'rotateY(90deg)' }, { transform: 'rotateY(0deg)' }], {
        duration: half,
        delay: FLY_MS + half,
        easing: 'cubic-bezier(0, 0, 0.3, 1)',
        fill: 'backwards',
    });

    for (const el of extras) {
        el.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 240,
            delay: FLY_MS + OPEN_MS - 160,
            fill: 'backwards',
        });
    }
}

/**
 * The opening in reverse: the left page folds up to edge-on, the cover swings
 * down over the right page, and the closed book shrinks back into its slot on
 * the shelf while the backdrop clears. Resolves when the book has landed.
 */
async function animateClose(dialog, spine) {
    if (!spine || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const book = dialog.querySelector('.open-book');
    const cover = dialog.querySelector('.book-cover');
    const leftPage = dialog.querySelector('.page-left');
    const extras = dialog.querySelectorAll('.book-close, .book-crease');
    const stacked = window.matchMedia('(max-width: 860px)').matches;

    // If it is closed while still opening, jump to the open state first.
    for (const anim of book.getAnimations({ subtree: true })) anim.finish();

    // Measure where the spine is now, in case the page scrolled while open.
    const to = spine.getBoundingClientRect();
    const target = cover.getBoundingClientRect();
    const dx = to.left + to.width / 2 - (target.left + target.width / 2);
    const dy = to.top + to.height / 2 - (target.top + target.height / 2);
    const sx = to.width / target.width;
    const sy = to.height / target.height;

    for (const el of extras) {
        el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' });
    }

    let fold;
    if (stacked) {
        fold = 130;
        cover.animate([{ opacity: 0 }, { opacity: 1 }], { duration: fold, fill: 'forwards' });
    } else {
        fold = FOLD_MS;
        const half = fold / 2;
        leftPage.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(90deg)' }], {
            duration: half,
            easing: 'cubic-bezier(0.7, 0, 1, 1)',
            fill: 'forwards',
        });
        cover.animate(
            [
                { opacity: 1, transform: 'rotateY(-90deg)' },
                { opacity: 1, transform: 'rotateY(0deg)' },
            ],
            { duration: half, delay: half, easing: 'cubic-bezier(0, 0, 0.55, 1)', fill: 'both' },
        );
    }

    book.style.transformOrigin = stacked ? '50% 50%' : '75% 50%';
    const flight = book.animate(
        [{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` }],
        { duration: RETURN_MS, delay: fold, easing: 'cubic-bezier(0.5, 0, 0.3, 1)', fill: 'forwards' },
    );

    try {
        dialog.animate(
            [
                { background: 'rgba(0, 0, 0, 0.72)', backdropFilter: 'blur(3px)' },
                { background: 'rgba(0, 0, 0, 0)', backdropFilter: 'blur(0px)' },
            ],
            { duration: fold + RETURN_MS, easing: 'ease-in', fill: 'forwards', pseudoElement: '::backdrop' },
        );
    } catch {
        // Older browsers can't animate ::backdrop; it just disappears at the end.
    }

    await flight.finished.catch(() => {});
}

const OpenBook = ({ book, onClose }) => (
    <article className={`open-book open-${kindOf(book)}`}>
        <div className="page page-left">
            <p className="page-kind">{kindLabel(book)}</p>
            <h3 id="book-title" className="page-title">
                {book.title}
            </h3>
            <PageBlock label="The problem" text={book.problem} />
            <PageBlock label="What I built" text={book.built} />
        </div>
        <div className="page page-right">
            <PageBlock label="The result" text={book.result} className="page-result" />
            {book.ai && <PageBlock label="The AI chapter" text={book.ai} className="page-ai" />}
            {book.tags?.length > 0 && (
                <ul className="page-tags">
                    {book.tags.map(tag => (
                        <li key={tag}>{tag}</li>
                    ))}
                </ul>
            )}
        </div>
        {/* The front cover: only seen while the book flies out and opens. */}
        <div className="book-cover" aria-hidden="true">
            <span className="cover-title">{spineOf(book)}</span>
            <span className="cover-kind">{kindLabel(book)}</span>
        </div>
        <span className="book-crease" aria-hidden="true" />
        <button type="button" className="book-close" onClick={onClose} aria-label="Close book">
            ×
        </button>
    </article>
);

const PageBlock = ({ label, text, className = '' }) =>
    text ? (
        <section className={`page-block ${className}`}>
            <h4>{label}</h4>
            <p>{text}</p>
        </section>
    ) : null;

export default Bookshelf;
