import { patchCoordinates } from '@mattbusel/throng-review/coordinates';

import { Annotation } from '../annotations/Annotation';

export interface ChangedFile {
    filename: string;
    patch?: string;
}

export function onlyChanged(
    annotations: Annotation[],
    files: ChangedFile[]
): Annotation[] {
    const additions = new Map<string, number[]>();
    for (const { filename, patch } of files) {
        if (!patch) continue;
        const lines: number[] = [];
        for (const row of patchCoordinates(patch)) {
            if (row.type === 'added') lines.push(row.newLine);
        }
        additions.set(filename, lines);
    }
    return annotations.filter(({ path, start_line, end_line }) =>
        additions
            .get(path)
            ?.some((line) => line >= start_line && line <= end_line)
    );
}
