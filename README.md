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

Pushes to `beta` create GitHub prereleases with a VSIX attached; they do not publish to either marketplace. The beta VSIX uses a semantic prerelease version and is intended for manual testing. Pushes to `main` publish stable releases to both marketplaces.

CI requires `RELEASE_PAT` (GitHub) for both branches. Stable releases also require `VSCE_PAT` (Visual Studio Marketplace) and `OVSX_PAT` (Open VSX). The build job uploads packaged VSIX files even if release credentials are unavailable. Each extension owns its changelog; do not edit generated changelogs manually.
