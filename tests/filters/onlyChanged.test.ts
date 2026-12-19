import { Annotation } from '../../src/annotations/Annotation';
import { onlyChanged } from '../../src/filters/onlyChanged';

const annotations: Annotation[] = [
    {
        start_line: 5,
        end_line: 5,
        start_column: 4,
        end_column: 21,
        path: 'jest/examples/typescript/memory.ts',
        annotation_level: 'warning',
        title: '🧾 Statement is not covered',
        message: 'Warning! Not covered statement',
    },
    {
        start_line: 9,
        end_line: 9,
        start_column: 4,
        end_column: 26,
        path: 'jest/examples/typescript/memory.ts',
        annotation_level: 'warning',
        title: '🧾 Statement is not covered',
        message: 'Warning! Not covered statement',
    },
    {
        start_line: 11,
        end_line: 11,
        start_column: 4,
        end_column: 24,
        path: 'jest/examples/typescript/memory.ts',
        annotation_level: 'warning',
        title: '🧾 Statement is not covered',
        message: 'Warning! Not covered statement',
    },
    {
        start_line: 15,
        end_line: 15,
        start_column: 4,
        end_column: 26,
        path: 'jest/examples/typescript/memory.ts',
        annotation_level: 'warning',
        title: '🧾 Statement is not covered',
        message: 'Warning! Not covered statement',
    },
];
const patchContent = `
@@ -7,5 +7,5 @@ name: Some commit name
    redoSomeStuff();
    if (untestedCondition) {
-     didUncoverStatement();
+     stillDoUncoverStatement();
    }
    // continue file
@@ -13,4 +13,5 @@ name: add line
    // call this all the time
+   callSomeOtherStuff()
    if (false) thisWasHereBefore()
    return
`;

describe('onlyChanged(annotations, patchContent)', () => {
    it('filters out annotations on unchanged files', () => {
        // Given
        const expected: Annotation[] = [annotations[1]];
        // When
        const actual = onlyChanged(annotations, [
            { filename: annotations[1].path, patch: patchContent },
        ]);
        // Then
        expect(actual).toEqual(expected);
    });

    it('counts blank context even without its leading space', () => {
        const annotation = annotations[0];
        const files = [
            {
                filename: annotation.path,
                patch: '@@ -4,2 +4,2 @@\n\n-old\n+new',
            },
        ];
        expect(
            onlyChanged(
                [{ ...annotation, start_line: 4, end_line: 4 }, annotation],
                files
            )
        ).toEqual([annotation]);
    });

    it('matches the new path, preserves multiline intersections and skips absent patches', () => {
        const annotation = {
            ...annotations[0],
            path: 'new name.ts',
            end_line: 8,
        };
        const files = [
            {
                filename: annotation.path,
                patch: '@@ -6 +6 @@\n-old\n+++counter',
            },
            { filename: annotations[0].path },
        ];
        expect(onlyChanged([...annotations, annotation], files)).toEqual([
            annotation,
        ]);
    });
});
