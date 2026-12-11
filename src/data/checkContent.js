// Checks the site's content files for mistakes: typos in field names, missing
// required fields, bad values. Used by `npm run check` (and so every build) and
// by the browser console during `npm run dev`.
//
// Returns { errors, warnings }, each a list of readable messages. Errors fail
// the build; warnings are just worth a look.

import { shelves, bookKinds } from './accomplishments.js';
import { profile } from './profile.js';
import { files, startup, jokes } from './terminal.js';

const BOOK_FIELDS = ['spine', 'title', 'kind', 'size', 'problem', 'built', 'result', 'ai', 'tags'];
const SHELF_FIELDS = ['label', 'books'];
const CAREER_FIELDS = ['year', 'title', 'org', 'detail'];
const LONG_SPINE = 22;
const FILE_FIELDS = ['name', 'hidden', 'text', 'show'];
const FILE_VIEWS = ['stack', 'bio', 'barcode'];

export function checkContent() {
    const errors = [];
    const warnings = [];

    const isText = v => typeof v === 'string' && v.trim() !== '';
    const optionalText = (v, where, field) => {
        if (v !== undefined && !isText(v)) errors.push(`${where}: "${field}" should be text.`);
    };
    const unknownFields = (obj, allowed, where) => {
        for (const key of Object.keys(obj)) {
            if (!allowed.includes(key)) {
                errors.push(`${where}: unknown field "${key}" (allowed: ${allowed.join(', ')}). Typo?`);
            }
        }
    };

    // Bookshelf
    if (!Array.isArray(shelves)) {
        errors.push('accomplishments.js: `shelves` should be a list.');
    } else {
        shelves.forEach((shelf, s) => {
            const shelfName = `Shelf ${s + 1}${isText(shelf?.label) ? ` ("${shelf.label}")` : ''}`;
            if (!shelf || typeof shelf !== 'object') {
                errors.push(`${shelfName}: should be { label, books }.`);
                return;
            }
            unknownFields(shelf, SHELF_FIELDS, shelfName);
            if (!isText(shelf.label)) errors.push(`${shelfName}: needs a "label".`);
            if (!Array.isArray(shelf.books)) {
                errors.push(`${shelfName}: "books" should be a list.`);
                return;
            }
            if (shelf.books.length === 0) warnings.push(`${shelfName}: has no books, so it will be an empty shelf.`);

            const spines = new Set();
            shelf.books.forEach((book, b) => {
                const where = `${shelfName}, book ${b + 1}${isText(book?.spine) ? ` ("${book.spine}")` : ''}`;
                if (!book || typeof book !== 'object') {
                    errors.push(`${where}: should be an object like { spine, title, ... }.`);
                    return;
                }
                unknownFields(book, BOOK_FIELDS, where);

                if (!isText(book.spine)) errors.push(`${where}: needs a "spine" title.`);
                if (!isText(book.title)) errors.push(`${where}: needs a "title".`);
                if (book.kind !== undefined && !bookKinds[book.kind]) {
                    errors.push(`${where}: "kind" is "${book.kind}"; use one of ${Object.keys(bookKinds).join(', ')}.`);
                }
                if (book.size !== undefined && ![1, 2, 3].includes(book.size)) {
                    errors.push(`${where}: "size" should be 1, 2 or 3.`);
                }
                for (const field of ['problem', 'built', 'result', 'ai']) optionalText(book[field], where, field);
                if (book.tags !== undefined && !(Array.isArray(book.tags) && book.tags.every(isText))) {
                    errors.push(`${where}: "tags" should be a list of text, like ['AWS', 'Python'].`);
                }

                if (isText(book.spine)) {
                    if (spines.has(book.spine)) errors.push(`${where}: another book on this shelf has the same spine.`);
                    spines.add(book.spine);
                    if (book.spine.length > LONG_SPINE) {
                        warnings.push(`${where}: spine is ${book.spine.length} characters; it will fit, but the book gets tall.`);
                    }
                }
                if (book.kind === undefined) warnings.push(`${where}: no "kind", so it shows as 'hand'.`);
                if (!book.problem && !book.built && !book.result) {
                    warnings.push(`${where}: has no problem, built or result text, so the open book is empty.`);
                }
                if (book.kind === 'arc' && !book.ai) {
                    warnings.push(`${where}: kind is 'arc' but there is no "ai" text for the AI chapter.`);
                }
            });
        });
    }

    // Timeline
    if (!Array.isArray(profile?.career)) {
        errors.push('profile.js: `career` should be a list.');
    } else {
        profile.career.forEach((entry, i) => {
            const where = `Timeline entry ${i + 1}${isText(entry?.title) ? ` ("${entry.title}")` : ''}`;
            if (!entry || typeof entry !== 'object') {
                errors.push(`${where}: should be { year, title, org, detail }.`);
                return;
            }
            unknownFields(entry, CAREER_FIELDS, where);
            if (!Number.isInteger(entry.year)) errors.push(`${where}: "year" should be a number, like 2022.`);
            if (!isText(entry.title)) errors.push(`${where}: needs a "title".`);
            optionalText(entry.org, where, 'org');
            optionalText(entry.detail, where, 'detail');
        });
    }

    // Tech and skills (terminal panel)
    if (!Array.isArray(profile?.stack)) {
        errors.push('profile.js: `stack` should be a list of { label, items }.');
    } else {
        profile.stack.forEach((group, i) => {
            const where = `Stack group ${i + 1}${isText(group?.label) ? ` ("${group.label}")` : ''}`;
            if (!group || typeof group !== 'object') {
                errors.push(`${where}: should be { label, items }.`);
                return;
            }
            unknownFields(group, ['label', 'items'], where);
            if (!isText(group.label)) errors.push(`${where}: needs a "label".`);
            if (!(Array.isArray(group.items) && group.items.length && group.items.every(isText))) {
                errors.push(`${where}: "items" should be a list of text, like ['Python', 'SQL'].`);
            }
        });
    }

    // Terminal files
    if (!Array.isArray(files)) {
        errors.push('terminal.js: `files` should be a list.');
    } else {
        const names = new Set();
        files.forEach((file, i) => {
            const where = `Terminal file ${i + 1}${isText(file?.name) ? ` ("${file.name}")` : ''}`;
            if (!file || typeof file !== 'object') {
                errors.push(`${where}: should be { name, text } or { name, show }.`);
                return;
            }
            unknownFields(file, FILE_FIELDS, where);
            if (!isText(file.name) || /\s/.test(file.name)) errors.push(`${where}: needs a "name" with no spaces.`);
            if (names.has(file.name)) errors.push(`${where}: another file has the same name.`);
            names.add(file.name);
            if (file.hidden !== undefined && typeof file.hidden !== 'boolean') {
                errors.push(`${where}: "hidden" should be true or false.`);
            }
            if (file.show !== undefined && !FILE_VIEWS.includes(file.show)) {
                errors.push(`${where}: "show" should be one of ${FILE_VIEWS.join(', ')}.`);
            }
            if (file.show === undefined && !isText(file.text)) errors.push(`${where}: needs "text" or "show".`);
            if (file.show === 'barcode' && !(isText(file.text) && /^[0-9A-Za-z. -]+$/.test(file.text))) {
                errors.push(`${where}: a barcode's "text" can only use letters, digits, spaces, '-' and '.'.`);
            }
            if (file.hidden && !file.name?.startsWith('.')) {
                warnings.push(`${where}: hidden files usually start with '.'.`);
            }
        });
    }
    if (!isText(startup)) errors.push("terminal.js: `startup` should be a command, like 'cat stack.txt'.");
    if (!jokes || typeof jokes !== 'object' || !Object.values(jokes).every(isText)) {
        errors.push('terminal.js: `jokes` should map commands to reply text.');
    }

    return { errors, warnings };
}
