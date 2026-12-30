# Contributing to Awesome File Managers

Please note that this project is released with a [Code of Conduct](CODE_OF_CONDUCT.md). By participating in this project, you agree to abide by its terms.

## Suggesting an App Without a Pull Request

Not comfortable editing Markdown or opening a pull request? Use the [Suggest a file manager](https://github.com/cgougui/awesome-file-managers/issues/new?template=suggest-app.md) issue form instead.

## Inclusion Criteria

Every file manager must meet all of these criteria:

- **Usable today:** It has a working public release and documentation or a website that explains what it does.
- **Actively maintained:** It has had a release or meaningful commits in the past 12 months, and its repository is not archived or deprecated.
- **At least six months old:** Its first public release or public repository is at least six months old. Newer tools are welcome back once they reach that age.
- **Established:** It has at least 100 GitHub stars, or independent coverage or a demonstrable user base if it is closed source or hosted elsewhere. Default file managers of major desktop environments also qualify.
- **Distinct:** It offers a workflow, platform, or feature set that is useful to people choosing between the listed tools.

Submissions from a tool's own developers are welcome. Say so in the issue or pull request. Tools made by a maintainer of this list need at least 100 GitHub stars and must be proposed in a public pull request that stays open for comments for at least one week.

Entries that no longer meet these criteria may be removed.

## Pull Request Guidelines

Ensure your pull request adheres to the following guidelines:

- **Search first:** Check previous suggestions and pull requests before making a new one, as yours may be a duplicate.
- **One entry per pull request:** Make an individual pull request for each suggestion.
- **Meets the criteria:** Only suggest file managers that meet the [inclusion criteria](#inclusion-criteria) and that you would personally recommend.
- **Format:** Use `- [Name](link) - Description (License).` where `License` is one of `Open Source`, `Freeware`, `Freemium`, or `Commercial`.
- **Descriptions:**
  - Keep it short, objective, and free of marketing hype or promotional phrasing.
  - Start with an uppercase letter and end with a period.
  - Do not start the description with the project name or articles (`A`, `An`, `The`).
- **Links:** Link to the official project website or canonical source repository, without trailing slashes (e.g., `https://example.com`, not `https://example.com/`).
- **Alphabetical order:** Place each new entry in alphabetical order within the most appropriate section. If an app supports multiple desktop OSes, put it under `Cross-platform`.
- **Polish:** Check spelling and grammar, and remove any trailing whitespace.
- **Update the data:** Add the same entry to [`tools.json`](tools.json), copying the shape of a tool in the same section. Then run `node .github/scripts/build.mjs`, which updates the finder and comparison matrix and tells you if the README doesn't match. Don't edit `COMPARISON.md` tables or the finder's tool list by hand. If you can't run it, open the pull request anyway and a maintainer will finish it.
- **Lint locally:** Run `npx awesome-lint` before opening your pull request to verify formatting and links.

## Badge for Listed Projects

If your file manager is listed and you'd like to link back from your README or website, you can use this badge:

```markdown
[![Awesome File Managers](https://awesome.re/mentioned-badge.svg)](https://github.com/cgougui/awesome-file-managers)
```

Thank you for your suggestions!
