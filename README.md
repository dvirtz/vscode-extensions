# VS Code Extensions

This repository contains independently versioned VS Code extensions.

- [Devcontainer SSH Terminal](extensions/devcontainer-ssh-terminal/README.md)

## Development

Use Node.js 22.14+ or the included development container. From the repository root, run `npm ci`, then `npm run build`, `npm run lint`, `npm run spellcheck`, `npm test`, or `npm run package`. Each command runs across extension workspaces. To target one extension, use `npm run <command> --workspace devcontainer-ssh-terminal`.

To select the extension used by the VS Code debug configurations, run the **Configure active extension** task. This uses the recommended Tasks Shell Input extension. Unit tests use the shared `test/automocks.ts` loader and each extension supplies its own VS Code mock at `test/unit/mocks/vscode.ts`.

The repository has one source license, `LICENSE.txt`. Packaging copies it into the extension directory as an ignored generated file.

On headless Linux, run integration tests with `xvfb-run -a npm test`. Set `VSCODE_VERSION=stable` to test the current VS Code version. VSIX files are created in each extension's directory.

## Releases

Each extension is released independently using conventional commits and semantic-release-monorepo. Commits must touch files under an extension's directory to be considered for its release; changes to shared tooling alone do not release extensions. Add new extensions as npm workspaces under `extensions/`, with their own package metadata and scripts. They can extend the shared release configuration and semantic-release-monorepo in a local `.releaserc.yml` and can extend `tsconfig.base.json`.

Pushes to `main` publish stable releases to the Visual Studio Marketplace and Open VSX. Pull request builds upload packaged VSIX files as workflow artifacts for testing.

Install the release GitHub App on this repository. Set the Actions variable `SEMANTIC_RELEASE_APP_ID` to the app's Client ID and the Actions secret `SEMANTIC_RELEASE_APP_PRIVATE_KEY` to the full contents of its downloaded PEM file, including the header and footer. Publishing also requires the Actions secrets `VSCE_PAT` for Visual Studio Marketplace and `OVSX_PAT` for Open VSX. Each extension owns its changelog; do not edit generated changelogs manually.
