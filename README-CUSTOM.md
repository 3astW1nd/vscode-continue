# VS Code Custom Build with Continue.dev

This is a custom build of **Visual Studio Code - Open Source (Code - OSS)** with **Continue.dev** pre-configured for AI-assisted coding.

## What's Different

- **GitHub Copilot removed** - Cleaned up and unused
- **Continue.dev installed** - AI code assistant integrated and ready to use
- **Full source code included** - Build and customize VS Code yourself
- **Development ready** - All tools and scripts included for building and testing

## Requirements

### System Requirements
- **Node.js**: 18.x or higher
- **npm**: 9.x or higher  
- **Python**: 3.8+ (for build scripts)
- **Git**: For version control
- **Disk space**: ~5GB (source code + node_modules + build output)

### Supported Operating Systems
- Linux (Ubuntu/Debian recommended for best experience)
- macOS (Intel and Apple Silicon)
- Windows (with WSL2 recommended)

## Quick Start

### 1. Clone and Setup

```bash
git clone <your-repo-url>
cd vscode
npm ci                    # Install dependencies (clean install)
npm run compile           # Compile TypeScript to JavaScript
```

### 2. Run VS Code

**Development mode:**
```bash
./scripts/code.sh          # Linux/macOS
.\scripts\code.bat         # Windows
```

**With Continue.dev enabled (Agents mode):**
```bash
./scripts/code.sh --agents --user-data-dir ~/.vscode-oss-dev
.\scripts\code.bat --agents --user-data-dir %userprofile%\.vscode-oss-dev
```

### 3. Configure Continue.dev

When VS Code launches:
1. Open the Continue panel (Ctrl+Shift+L or Cmd+Shift+L)
2. Add your AI provider credentials (OpenAI, Claude, etc.)
3. Select your preferred model
4. Start asking Continue questions about your code!

## Building from Source

### Development Build

```bash
# Watch mode - auto-recompile on file changes
npm run watch

# In another terminal, run VS Code
./scripts/code.sh
```

### Release Build

```bash
npm run compile
npm run build            # Creates production binaries

# For specific platform:
npm run build -- --linux     # Linux
npm run build -- --macos     # macOS
npm run build -- --windows   # Windows
```

## Project Structure

```
├── src/                 # Main TypeScript source code
├── extensions/          # Built-in extensions
├── build/               # Build scripts and configuration
├── scripts/             # Development and build scripts
├── test/                # Tests and test utilities
├── resources/           # Static resources (icons, themes)
└── out/                 # Compiled JavaScript (generated)
```

## Customization

### Adding Extensions

Extensions can be installed through the VS Code UI or by:

1. **From source** - Add to `extensions/` folder
2. **From marketplace** - Use the Extensions view in VS Code
3. **Programmatically** - Add to extension lists in configuration

### Tweaking the Build

Edit these files to customize your build:
- `product.json` - Product information and defaults
- `build/gulpfile.ts` - Build system configuration
- `src/vs/workbench/workbench.web.main.ts` - Entry point

## Common Tasks

### Run Tests

```bash
# Unit tests
./scripts/test.sh                    # Linux/macOS
.\scripts\test.bat                   # Windows

# Integration tests
./scripts/test-integration.sh         # Linux/macOS
.\scripts\test-integration.bat        # Windows

# Run specific test file
./scripts/test.sh --grep "feature-name"
```

### Code Quality Checks

```bash
npm run eslint           # Check code style
npm run hygiene          # Run all hygiene checks
npm run compile-check    # Check TypeScript compilation
```

### Format Code

```bash
npm run format           # Auto-format code
```

## Continue.dev Usage

### Basic Commands

- **Chat**: Ask Continue questions about your code
- **Edit**: Use inline code editing assistance
- **Actions**: Custom actions available through the palette

### Configuration

Continue settings are stored in:
- Linux/macOS: `~/.config/continue/config.json`
- Windows: `%AppData%\continue\config.json`

Example configuration:

```json
{
  "models": [
    {
      "title": "GPT-4",
      "provider": "openai",
      "model": "gpt-4",
      "apiKey": "sk-..."
    }
  ],
  "tabAutocompleteModel": {
    "title": "GPT-3.5",
    "provider": "openai",
    "model": "gpt-3.5-turbo",
    "apiKey": "sk-..."
  }
}
```

## Troubleshooting

### Build Issues

**Issue**: `npm ci` fails
```bash
# Solution: Clear cache and retry
npm cache clean --force
rm -rf node_modules package-lock.json
npm ci
```

**Issue**: Port already in use
```bash
# Kill the existing process
lsof -i :5901        # Find process using port 5901
kill -9 <PID>        # Kill the process
```

### Runtime Issues

**Continue not appearing**: 
- Make sure you launched with `--agents` flag
- Check that Continue extension is installed: `Extensions → Continue`
- Restart VS Code

**Compilation errors**:
```bash
# Full rebuild
npm run kill-watch     # Stop any running build
npm ci                 # Fresh install
npm run compile        # Recompile everything
```

### Debugging

Enable debug output:

```bash
# Linux/macOS
VERBOSE=1 ./scripts/code.sh

# Windows
$env:VERBOSE="1"; .\scripts\code.bat
```

## Contributing & Development

### Code Style

- **Indentation**: Tabs (not spaces)
- **Naming**: PascalCase for types/enums, camelCase for functions/variables
- **Strings**: "double quotes" for user-facing strings, 'single quotes' otherwise
- **Comments**: JSDoc style for functions/interfaces

### Submitting Changes

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Make your changes
3. Run tests: `./scripts/test.sh`
4. Run hygiene checks: `npm run hygiene`
5. Commit and push: `git commit -m "feat: description"` and `git push origin feature/my-feature`
6. Open a pull request

## Additional Resources

- **Official Docs**: [code.visualstudio.com/docs](https://code.visualstudio.com/docs)
- **Continue Docs**: [docs.continue.dev](https://docs.continue.dev)
- **VS Code Contributing**: [github.com/microsoft/vscode/wiki/How-to-Contribute](https://github.com/microsoft/vscode/wiki/How-to-Contribute)
- **Issue Tracker**: [github.com/microsoft/vscode/issues](https://github.com/microsoft/vscode/issues)

## License

This project is licensed under the **MIT License** - see [LICENSE.txt](LICENSE.txt) for details.

VS Code is a Microsoft product; Continue.dev is open source. Both can be used commercially.

## Support

For issues related to:
- **VS Code**: See [VS Code issues](https://github.com/microsoft/vscode/issues)
- **Continue.dev**: See [Continue issues](https://github.com/continuedev/continue/issues)
- **This build**: Create an issue in this repository

---

**Happy coding with Continue.dev!** 🚀
