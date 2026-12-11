import React, { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { allBooks, openBook } from './books';

const PROMPT = `${profile.handle}@github:~$`;

// Commands whose output is a component, not text.
const STACK = Symbol('stack');
const BOOKS = Symbol('books');

const Stack = () => (
    <div className="stack">
        {profile.stack.map(group => (
            <div key={group.label} className="stack-group">
                <div className="stack-label"># {group.label}</div>
                <ul className="stack-items">
                    {group.items.map(item => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </div>
        ))}
    </div>
);

const Books = () => (
    <ol className="term-books">
        {allBooks.map(({ id, book, shelf }, n) => (
            <li key={id}>
                <button type="button" className="term-book" onClick={() => openBook(id)}>
                    <span className="term-book-num">{n + 1}</span>
                    <span className="term-book-spine">{book.spine || book.title}</span>
                    <span className="term-book-shelf">{shelf.split(' · ')[0]}</span>
                </button>
            </li>
        ))}
    </ol>
);

const HELP = [
    ['stack', 'languages, platforms and tools'],
    ['books', 'list the accomplishments'],
    ['open <book>', 'open a book by number or name'],
    ['whoami', 'who is this'],
    ['github', 'open my GitHub profile'],
    ['linkedin', 'switch to the professional side'],
    ['clear', 'clear the screen'],
];

// `open 3`, `open payments`, `open "0 → 500k users"`: number, or any part of
// the spine or title.
const findBook = arg => {
    const q = arg.trim().toLowerCase().replace(/^["']|["']$/g, '');
    if (!q) return null;
    if (/^\d+$/.test(q)) return allBooks[Number(q) - 1] || null;
    return (
        allBooks.find(({ book }) => (book.spine || '').toLowerCase() === q) ||
        allBooks.find(({ book }) => `${book.spine || ''} ${book.title}`.toLowerCase().includes(q)) ||
        null
    );
};

const TerminalPanel = () => {
    const [history, setHistory] = useState([{ id: 0, command: 'cat stack.txt', output: STACK }]);
    const [input, setInput] = useState('');
    const nextId = useRef(1);
    const screenRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        const screen = screenRef.current;
        if (screen && history.length > 1) screen.scrollTop = screen.scrollHeight;
    }, [history]);

    const run = raw => {
        const [cmd, ...args] = raw.trim().split(/\s+/);
        const arg = args.join(' ');
        switch (cmd) {
            case '':
                return null;
            case 'help':
                return (
                    <dl className="term-help">
                        {HELP.map(([c, d]) => (
                            <React.Fragment key={c}>
                                <dt>{c}</dt>
                                <dd>{d}</dd>
                            </React.Fragment>
                        ))}
                    </dl>
                );
            case 'stack':
            case 'cat':
                return cmd === 'cat' && arg && arg !== 'stack.txt' ? `cat: ${arg}: no such file` : STACK;
            case 'books':
            case 'ls':
                return BOOKS;
            case 'open': {
                const found = findBook(arg);
                if (!found) return `open: no such book: ${arg || '(none)'}. try 'books'`;
                openBook(found.id);
                return `opening "${found.book.title}"…`;
            }
            case 'whoami':
                return `${profile.handle} — the personal side of ${profile.name}. On GitHub since ${profile.github.joined}.`;
            case 'github':
                window.open(profile.github.url, '_blank', 'noopener');
                return `opening ${profile.github.url}…`;
            case 'linkedin':
                document.getElementById('professional')?.scrollIntoView({ behavior: 'smooth' });
                return 'see you on the other side →';
            case 'sudo':
                return 'nice try.';
            default:
                return `${cmd}: command not found. try 'help'`;
        }
    };

    const onSubmit = e => {
        e.preventDefault();
        const command = input;
        setInput('');
        if (command.trim() === 'clear') {
            setHistory([]);
            return;
        }
        setHistory(h => [...h, { id: nextId.current++, command, output: run(command) }]);
    };

    const render = output => (output === STACK ? <Stack /> : output === BOOKS ? <Books /> : output);

    return (
        <section className="panel panel-personal" aria-labelledby="personal-title">
            <header className="panel-header">
                <p className="panel-kicker">personal</p>
                <h2 id="personal-title">Code &amp; Create</h2>
            </header>

            <div className="terminal" onClick={() => inputRef.current?.focus({ preventScroll: true })}>
                <div className="terminal-bar" aria-hidden="true">
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                    <span className="terminal-title">~/about</span>
                </div>
                <div className="terminal-screen" ref={screenRef} aria-live="polite">
                    {history.map(entry => (
                        <div key={entry.id} className="term-entry">
                            <div className="term-line">
                                <span className="prompt">{PROMPT}</span> {entry.command}
                            </div>
                            {entry.output && <div className="term-output">{render(entry.output)}</div>}
                        </div>
                    ))}
                    <form className="term-line term-input-line" onSubmit={onSubmit}>
                        <label htmlFor="term-input" className="prompt">
                            {PROMPT}
                        </label>
                        <input
                            id="term-input"
                            ref={inputRef}
                            className="term-input"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="type 'help'"
                            autoComplete="off"
                            autoCapitalize="off"
                            spellCheck="false"
                        />
                    </form>
                </div>
            </div>

            <a className="panel-cta cta-personal" href={profile.github.url} target="_blank" rel="noopener noreferrer">
                <GitHubIcon /> github.com/{profile.github.user}
                <span aria-hidden="true">→</span>
            </a>
        </section>
    );
};

export const GitHubIcon = () => (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
);

export default TerminalPanel;
