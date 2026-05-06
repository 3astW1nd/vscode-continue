# Setup Instructions for VS Code with Continue.dev

Detailed platform-specific setup instructions.

## Linux (Ubuntu/Debian)

### Prerequisites

```bash
# Update package lists
sudo apt update

# Install Node.js 18+
sudo apt install nodejs npm

# Install build tools
sudo apt install build-essential python3 git

# Install additional dependencies for VS Code
sudo apt install libxss1 libkebab-0d0 libnss3 libxkbfile1
```

### Setup

```bash
# Clone the repository
git clone <your-repo-url> vscode-custom
cd vscode-custom

# Install dependencies
npm ci

# Compile
npm run compile

# Run VS Code
./scripts/code.sh

# Run with Continue enabled
./scripts/code.sh --agents
```

## macOS (Intel & Apple Silicon)

### Prerequisites

```bash
# Install Homebrew (if not installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node

# Install Python
brew install python3

# Verify installations
node --version    # Should be 18+
npm --version     # Should be 9+
```

### Setup

```bash
# Clone the repository
git clone <your-repo-url> vscode-custom
cd vscode-custom

# Install dependencies
npm ci

# Compile (might take 5-10 minutes)
npm run compile

# Run VS Code
./scripts/code.sh

# Run with Continue enabled
./scripts/code.sh --agents
```

**Apple Silicon Note**: The build should automatically detect and use the ARM64 architecture.

## Windows (Native)

### Prerequisites

1. **Node.js**: Download from [nodejs.org](https://nodejs.org/) (18+ LTS recommended)
2. **Python**: Download from [python.org](https://www.python.org/) (3.8+)
   - Check "Add Python to PATH" during installation
3. **Git**: Download from [git-scm.com](https://git-scm.com/)
4. **Visual C++ Build Tools**: Download from [Visual Studio Build Tools](https://visualstudio.microsoft.com/downloads/)

### Setup

Open PowerShell or Command Prompt:

```bash
# Clone the repository
git clone <your-repo-url> vscode-custom
cd vscode-custom

# Install dependencies
npm ci

# Compile
npm run compile

# Run VS Code
.\scripts\code.bat

# Run with Continue enabled
.\scripts\code.bat --agents
```

## Windows (WSL2 - Recommended)

### Prerequisites

```bash
# Enable WSL2 (Run in PowerShell as Administrator)
wsl --install
wsl --set-default-version 2

# Install a distribution (e.g., Ubuntu)
wsl --install -d Ubuntu
```

### Setup inside WSL2

```bash
# Inside WSL2 terminal
wsl

# Update package lists
sudo apt update
sudo apt upgrade

# Install Node.js
sudo apt install nodejs npm

# Install build tools
sudo apt install build-essential python3 git

# Clone and setup
git clone <your-repo-url> vscode-custom
cd vscode-custom
npm ci
npm run compile
./scripts/code.sh --agents
```

## Docker Setup (Optional)

If you prefer containerization:

```dockerfile
FROM ubuntu:22.04

RUN apt-get update && apt-get install -y \
    nodejs npm python3 build-essential git

WORKDIR /workspace

COPY . /workspace

RUN npm ci && npm run compile

CMD ["./scripts/code.sh", "--agents"]
```

Build and run:

```bash
docker build -t vscode-continue .
docker run -it vscode-continue
```

## Continue.dev Configuration

### 1. First Launch

When you first run VS Code with Continue:
1. The Continue extension will initialize
2. A settings dialog may appear
3. You'll need to configure your AI provider

### 2. Add AI Provider

#### Option A: OpenAI

```json
{
  "models": [
    {
      "title": "GPT-4",
      "provider": "openai",
      "model": "gpt-4",
      "apiKey": "sk-..." // Get from platform.openai.com
    }
  ]
}
```

#### Option B: Anthropic Claude

```json
{
  "models": [
    {
      "title": "Claude 3",
      "provider": "anthropic",
      "model": "claude-3-sonnet-20240229",
      "apiKey": "sk-ant-..." // Get from console.anthropic.com
    }
  ]
}
```

#### Option C: Local Model (Ollama)

```json
{
  "models": [
    {
      "title": "Llama 2 Local",
      "provider": "ollama",
      "model": "llama2",
      "url": "http://localhost:11434"
    }
  ]
}
```

### 3. Configuration File Locations

- **Linux/macOS**: `~/.config/continue/config.json`
- **Windows**: `%AppData%\continue\config.json`

Edit directly or use the Continue UI: `Ctrl+Shift+L` → Settings

## Troubleshooting

### Module Not Found Errors

```bash
# Clear and reinstall
rm -rf node_modules
npm cache clean --force
npm ci
```

### Port Conflicts

```bash
# Find process using port
netstat -ano | findstr :5901    # Windows
lsof -i :5901                    # macOS/Linux

# Kill the process
taskkill /PID <PID> /F          # Windows
kill -9 <PID>                    # macOS/Linux
```

### Build Hangs

```bash
# Check if npm is stuck
npm list                  # List all dependencies

# Try rebuild from scratch
npm ci --legacy-peer-deps
npm run compile
```

### Memory Issues

If the build runs out of memory:

```bash
# Increase Node memory limit
NODE_OPTIONS=--max_old_space_size=4096 npm run compile
```

## Development Workflow

### Watch Mode

For active development, run in separate terminals:

```bash
# Terminal 1: Watch for changes
npm run watch

# Terminal 2: Run VS Code
./scripts/code.sh
```

Changes to source files will automatically recompile.

### Running Tests

```bash
# Unit tests
./scripts/test.sh

# Integration tests  
./scripts/test-integration.sh

# Specific test file
./scripts/test.sh --grep "feature-name"
```

### Code Quality

```bash
# ESLint check
npm run eslint

# Full hygiene check (formatting, linting, etc.)
npm run hygiene
```

## Next Steps

1. **Explore VS Code**: Familiarize yourself with the interface
2. **Install Extensions**: Add extensions from the marketplace
3. **Try Continue**: Use `Ctrl+Shift+L` to open Continue panel
4. **Read Docs**: Check [Continue documentation](https://docs.continue.dev)
5. **Customize**: Modify settings and keybindings to your preference

## Performance Tips

1. **Disable unneeded extensions**: Improves startup time
2. **Use workspace settings**: Create `.vscode/settings.json` for project-specific config
3. **Limit file watchers**: Configure `files.watcherExclude` to prevent watching large directories
4. **Enable code folding**: Helps with large files

## Getting Help

- **VS Code Issues**: [github.com/microsoft/vscode/issues](https://github.com/microsoft/vscode/issues)
- **Continue Issues**: [github.com/continuedev/continue/issues](https://github.com/continuedev/continue/issues)
- **Stack Overflow**: Tag with `vscode` or `continue-dev`

---

**Stuck?** Create an issue in this repository with:
- Your OS and version
- Node/npm versions (`node --version`, `npm --version`)
- Error message or describe what's not working
- Steps to reproduce
