[![Main](https://github.com/dvirtz/vscode-extensions/workflows/Main/badge.svg)](https://github.com/dvirtz/vscode-extensions/actions?query=workflow%3AMain) [![Visual Studio Marketplace Version](https://badgen.net/vs-marketplace/v/dvirtz.devcontainer-ssh-terminal)](https://marketplace.visualstudio.com/items?itemName=dvirtz.devcontainer-ssh-terminal) [![Open VSX Version](https://badgen.net/open-vsx/version/dvirtz/devcontainer-ssh-terminal?label=Open%20VSX)](https://open-vsx.org/extension/dvirtz/devcontainer-ssh-terminal)

# Devcontainer SSH Terminal

Open a terminal on a devcontainer’s SSH host.

## Usage

Requires desktop VS Code 1.91.1+, local OpenSSH, and a trusted container workspace on a POSIX SSH host.

1. Install Devcontainer SSH Terminal from the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=dvirtz.devcontainer-ssh-terminal) or [Open VSX](https://open-vsx.org/extension/dvirtz/devcontainer-ssh-terminal) in your **local** VS Code instance.
2. Open a container through **Remote-SSH**, or using a **Docker SSH endpoint or context**.
3. Run **Dev Containers: Open SSH Host Terminal** from the Command Palette.

Each invocation opens a new terminal. It starts in the original host project directory when known, otherwise your SSH home directory. SSH uses your existing local keys, agent, and configuration, including **Remote.SSH: Path** and **Config File** settings.

The command is hidden and unregistered in local workspaces. There are no extension-specific settings or default keybindings.

## Limitations

- Local containers without an SSH host, Docker TCP endpoints, nested remote connections, and Windows SSH hosts are unsupported.
- Docker contexts require a local Docker CLI; **Dev Containers: Docker Path** and **Docker Args** are honored.
- Host detection relies on internal Dev Containers metadata, which may change between versions.

If a connection fails, check that the host works with your local SSH client or that the recorded Docker context exists locally. SSH authentication prompts and errors appear in the terminal.

## Development

See the [repository development and release instructions](../../README.md).

[MIT license](../../LICENSE.txt).
