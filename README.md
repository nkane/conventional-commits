# Conventional Commits

[![ci](https://github.com/nkane/conventional-commits/actions/workflows/ci.yaml/badge.svg)](https://github.com/nkane/conventional-commits/actions/workflows/ci.yaml)

A drop-in setup that enforces [Conventional Commits](https://www.conventionalcommits.org/) in three places, and turns them into release notes:

| Where | What | File |
|---|---|---|
| Your machine | A husky `commit-msg` hook rejects bad messages before the commit is made | `.husky/commit-msg` |
| CI | Every commit in a pull request, or in a push to `main`, is linted | `.github/workflows/ci.yaml` |
| Releases | Pushing a `vX.Y.Z` tag publishes a GitHub release with notes grouped by type, and updates `CHANGELOG.md` | `.github/workflows/release-changelog.yaml` |

The rules live in one file, `.commitlintrc`, and `npm test` checks that it accepts and rejects what this README says.

## Commit format

```
<type>(<optional scope>)<optional !>: <subject>

<optional body>

<optional footer>
```

```
feat(auth): add GitHub login
fix!: drop support for Node 18
docs: explain the release workflow
```

### Allowed types

| Type | Use for |
|---|---|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation only |
| `style` | Formatting, with no change in behavior |
| `refactor` | A code change that's neither a fix nor a feature |
| `perf` | A performance improvement |
| `test` | Adding or fixing tests |
| `build` | Build system or dependencies |
| `ops` | CI, deployment, infrastructure |
| `chore` | Anything else that doesn't touch source or tests |
| `revert` | Reverting an earlier commit |
| `story`, `enabler`, `spike` | Agile work items: a user story, enabling work, a time-boxed investigation |
| `wip` | Work in progress, to be squashed before merge |
| `merge`, `subtree` | Merge commits and `git subtree` operations |

### Rules

These come from [`@commitlint/config-conventional`](https://github.com/conventional-changelog/commitlint/tree/master/%40commitlint/config-conventional), with changes:

- **The type list is extended** with the types above.
- **Length limits are off.** Long subjects, body lines and footers are allowed.
- **Still enforced:** a known lower-case type, a non-empty subject, a space after the colon, no trailing period, and no sentence-case, start-case, pascal-case or upper-case subject.
- **Breaking changes** are marked with `!` after the type or scope, or with a `BREAKING CHANGE:` footer.

## Adding it to a project

Copy these into the project:

```
.commitlintrc
.husky/commit-msg
.github/workflows/ci.yaml               # the commitlint job, at least
.github/workflows/release-changelog.yaml
```

Then install the tools and enable the hook:

```sh
npm install --save-dev @commitlint/cli @commitlint/config-conventional husky
npm pkg set scripts.prepare=husky
npm install   # runs prepare, which points git at .husky/
```

For a non-Node project, keep the `package.json` to hold these dev tools, or drop the hook and rely on the CI job alone.

You can also click **Use this template** on GitHub to start a new repository from this one.

## Cutting a release

```sh
git tag v1.2.0
git push origin v1.2.0
```

The release workflow groups the commits since the previous tag by type, publishes them as the release notes, and commits the same entry to `CHANGELOG.md` on `main`. That commit is itself conventional and carries `[skip ci]`.

## Development

```sh
npm install
npm test               # check the rules against the examples in test/
npm run lint:commits   # lint your last commit
echo "feat: try it" | npx commitlint
```
