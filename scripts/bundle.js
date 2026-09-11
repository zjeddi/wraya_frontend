const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

const dist = path.join(
    __dirname,
    '..',
    'dist',
    'wraya',
    'browser'
);

const indexPath = path.join(dist, 'index.html');
const index = fs.readFileSync(indexPath, 'utf8');

// Find JS files referenced by index.html
const scripts = [
    ...index.matchAll(/<script[^>]+src="([^"]+\.js)"[^>]*>/g)
]
    .map(match => match[1])
    .filter(src => !src.startsWith('tinymce/'));

if (scripts.length === 0) {
    throw new Error('No Angular JavaScript files found.');
}

console.log('Angular JS files:');
scripts.forEach(file => console.log('  ' + file));

// Create temporary entry file
const entry = scripts
    .map(src => `import "./${src}";`)
    .join('\n');

const entryPath = path.join(dist, '__bundle_entry.js');

fs.writeFileSync(entryPath, entry);

esbuild.build({
    entryPoints: [entryPath],
    bundle: true,
    minify: true,
    outfile: path.join(dist, 'app.js'),
    format: 'esm',
    sourcemap: false
})
.then(() => {

    console.log('Created app.js');

    // Remove temporary entry
    fs.unlinkSync(entryPath);

    // Remove Angular JS script references from index.html
    let newIndex = index;

    scripts.forEach(src => {
        const escaped = src.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        newIndex = newIndex.replace(
            new RegExp(
                `<script[^>]+src="${escaped}"[^>]*><\\/script>\\s*`,
                'g'
            ),
            ''
        );
    });

    // Add app.js
    newIndex = newIndex.replace(
        '</body>',
        '<script src="app.js" type="module"></script></body>'
    );

    fs.writeFileSync(indexPath, newIndex);

    console.log('Updated index.html');

})
.catch(error => {
    console.error(error);
    process.exit(1);
});