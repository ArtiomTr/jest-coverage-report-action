module.exports = {
    moduleFileExtensions: ['ts', 'js'],
    moduleNameMapper: {
        '^@mattbusel/throng-review/coordinates$': require.resolve(
            '@mattbusel/throng-review/coordinates'
        ),
    },
    transformIgnorePatterns: ['node_modules/(?!@mattbusel/throng-review/)'],
    transform: {
        '^.+\\.mjs$': '<rootDir>/esmTransformer.js',
        '^.+\\.ts$': 'ts-jest',
        '^.+\\.md$': '<rootDir>/fileTransformer.js',
    },
    testMatch: ['**/*.(test|spec).ts'],
    globals: {
        'ts-jest': {
            babelConfig: true,
        },
    },
    collectCoverageFrom: ['src/**/{!(index.ts),}.ts'],
    coveragePathIgnorePatterns: ['/node_modules/'],
};
