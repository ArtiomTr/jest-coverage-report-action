import { context, getOctokit } from '@actions/github';

import { ChangedFile } from '../filters/onlyChanged';
import { Options } from '../typings/Options';

// A commit-by-commit patch can contain the same file repeatedly, with line
// numbers that no longer match the tested head. Use GitHub's net PR diff.
export async function getPrPatch(
    octokit: ReturnType<typeof getOctokit>,
    options: Options
): Promise<ChangedFile[]> {
    return octokit.paginate(octokit.rest.pulls.listFiles, {
        ...context.repo,
        pull_number: options.pullRequest!.number,
        per_page: 100,
    });
}
