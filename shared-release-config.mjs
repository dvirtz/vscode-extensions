import { execFileSync } from 'node:child_process';

const branch = process.env.GITHUB_REF_NAME || execFileSync('git', ['branch', '--show-current'], { encoding: 'utf8' }).trim();
const isBeta = branch === 'beta';

export const branches = ['main', { name: 'beta', prerelease: true }];

export const plugins = [
  ['@semantic-release/commit-analyzer', {
    preset: 'conventionalcommits',
    releaseRules: [
      { type: 'chore', release: 'patch' },
      { type: 'docs', release: 'patch' },
      { type: 'test', release: 'patch' },
    ],
  }],
  ['@semantic-release/release-notes-generator', { preset: 'conventionalcommits' }],
  '@semantic-release/changelog',
  ['@semantic-release/npm', { npmPublish: false }],
  ['@semantic-release/git', { assets: ['CHANGELOG.md', 'package.json'] }],
  ['semantic-release-vsce', { packageVsix: true, publish: !isBeta }],
  ['@semantic-release/github', { assets: [{ path: '*.vsix', label: 'Extension File' }] }],
];
