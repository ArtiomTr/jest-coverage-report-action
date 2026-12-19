import { getOctokit } from '@actions/github';

import { Options } from '../../src/typings/Options';
import { getPrPatch } from '../../src/utils/getPrPatch';

it('requests the paginated net file changes for the selected PR', async () => {
    const files = [
        { filename: 'new name.ts', patch: '@@ -1 +1 @@\n-old\n+new' },
    ];
    const paginate = jest.fn().mockResolvedValue(files);
    const listFiles = jest.fn();
    const client = { paginate, rest: { pulls: { listFiles } } };
    const result = await getPrPatch(
        (client as unknown) as ReturnType<typeof getOctokit>,
        { pullRequest: { number: 42 } } as Options
    );
    expect(paginate).toHaveBeenCalledWith(
        listFiles,
        expect.objectContaining({ pull_number: 42, per_page: 100 })
    );
    expect(result).toEqual(files);
});
