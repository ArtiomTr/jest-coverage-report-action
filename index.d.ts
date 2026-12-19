declare module '*.md' {
    const text: string;

    export default text;
}

// TypeScript 4.1 cannot resolve the package's .d.mts declaration.
declare module '@mattbusel/throng-review/coordinates' {
    export function patchCoordinates(
        patch: string
    ): Generator<
        | { type: 'added'; newLine: number }
        | { type: 'removed' | 'context'; newLine: number | null }
    >;
}
