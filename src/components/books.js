import { shelves } from '../data/accomplishments';

// Shared between the bookshelf and the terminal, so the terminal can list and
// open books without reaching into the bookshelf's internals.

export const bookId = (shelf, book) => `${shelf}-${book}`;

/** Every book on the shelves, in order, with its shelf label. */
export const allBooks = shelves.flatMap((shelf, s) =>
    shelf.books.map((book, i) => ({ id: bookId(s, i), book, shelf: shelf.label })),
);

/**
 * Opens a book from outside the bookshelf (the terminal's `open` command):
 * scrolls its spine into view, then clicks it so it flies off the shelf as usual.
 */
export function openBook(id) {
    const spine = document.querySelector(`.book[data-book="${id}"]`);
    if (!spine) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    spine.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    // Focus the spine so it gets focus back when the book closes, without the
    // page jumping back to wherever focus was before.
    setTimeout(
        () => {
            spine.focus({ preventScroll: true });
            spine.click();
        },
        reduce ? 0 : 550,
    );
}
