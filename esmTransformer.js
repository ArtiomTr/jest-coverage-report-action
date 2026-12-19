// Jest 27 runs the tests in CommonJS. Load the same ESM parser as the action.
module.exports = {
    process(source) {
        return require('esbuild').transformSync(source, { format: 'cjs' });
    },
};
