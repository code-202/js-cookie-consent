export default {
    transform: {
        '^.+\\.tsx?$': 'ts-jest'
    },
    // Sources use explicit ".js" extensions (required by ESM output); map them back to the .ts files.
    moduleNameMapper: {
        '^(\\.{1,2}/.*)\\.js$': '$1'
    },
    testMatch: [
        '**/test/**/*.test.ts'
    ],
    testEnvironment: "node",
};
