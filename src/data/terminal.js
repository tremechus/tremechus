// The terminal panel's pretend file system. `ls` lists the files, `ls -a`
// also shows hidden ones, and `cat <file>` prints one.
//
// To add a file, copy this into `files`:
//
//     {
//         name: 'notes.txt',     // what `ls` shows and `cat` takes
//         hidden: false,         // optional: true = only shown by `ls -a` (by convention, start with '.')
//         text: 'Line one\nLine two',
//     },
//
// A file has either `text` or `show`. `show` picks a special view built into
// the terminal: 'stack' (the skills list in profile.js), 'bio' (the bio in
// profile.js) or 'barcode' (draws `text` as a scannable Code 39 barcode).
//
// The first command the terminal runs on load is `startup`.

export const startup = 'cat stack.txt';

export const files = [
    { name: 'stack.txt', show: 'stack' },
    { name: 'about.txt', show: 'bio' },
    {
        name: 'todo.txt',
        text: [
            '[x] write code for 25+ years',
            '[x] take a platform from pre-launch to 500k users',
            '[x] teach the AI to write the code',
            '[ ] teach the AI to write this list',
            '[ ] stop hiding files in this terminal',
        ].join('\n'),
    },
    {
        name: '.plan',
        hidden: true,
        text: [
            'Plan:',
            '  Currently: building with AI agents.',
            '  Previously: building without them.',
            '  Always: owning the result.',
        ].join('\n'),
    },
    {
        // A nod to the VIN scanner (2010), which had its own Code 39 decoder.
        name: '.barcode',
        hidden: true,
        show: 'barcode',
        text: 'TREMECHUS',
    },
];

// Replies to commands that aren't real here. Anything not listed (and not a
// built-in command) gets "command not found".
export const jokes = {
    sudo: 'nice try.',
    rm: 'rm: permission denied. this is a portfolio, not a sandbox.',
    exit: 'there is no exit. only scroll ↓',
    cd: "cd: you're already where the good stuff is.",
    vim: 'you are now trapped in vim. (just kidding. type :q to... no, wait.)',
    ':q': 'see? you got out.',
};
