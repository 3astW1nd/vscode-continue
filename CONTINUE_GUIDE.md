# Continue.dev Quick Start Guide

## Opening Continue

- **Keyboard**: `Ctrl+Shift+L` (Windows/Linux) or `Cmd+Shift+L` (macOS)
- **Command Palette**: `Ctrl+Shift+P` → "Continue: Focus" (Windows/Linux)
- **Sidebar**: Look for the Continue icon in the sidebar

## Basic Features

### 1. Chat

Ask Continue questions about your code:

```
"How do I fix this bug in the selected code?"
"What does this function do?"
"Generate unit tests for this function"
"Refactor this code to be more readable"
```

**Tips:**
- Select code before asking for context
- Use `@` to reference files: "@myfile.ts what does this do?"
- Use `/` for special commands: `/edit`, `/debug`

### 2. Inline Edit

Make quick code changes:

```
1. Select code
2. Press Ctrl+L (or right-click → "Ask Continue")
3. Type your request: "Add error handling"
4. Review changes and accept
```

### 3. Tab Autocomplete

Get AI suggestions as you type (if configured):

- Start typing and Continue suggests completions
- Press `Tab` to accept, `Escape` to reject
- Can be enabled/disabled in settings

## Common Tasks

### Generate Code

```
Request: "Generate a function that converts JSON to CSV"
Continue will:
1. Show you the code
2. Ask if you want to insert it
3. Place it in your file
```

### Debug Code

```
Request: "Why is my code throwing 'undefined is not a function'?"
Continue can:
1. Analyze the selected code
2. Explain the issue
3. Suggest fixes
```

### Write Tests

```
Request: "Write unit tests for this function"
Continue will generate test cases and show results
```

### Understand Code

```
Request: "Explain this algorithm step by step"
Great for learning or documenting complex code
```

### Refactor Code

```
Request: "Refactor this to use async/await instead of promises"
Continue suggests improvements and shows the diff
```

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Open Continue | `Ctrl+Shift+L` |
| New Chat | `Ctrl+Shift+N` |
| Close Continue | `Escape` |
| Accept Suggestion | `Tab` |
| Reject Suggestion | `Escape` |
| Edit Line | `Ctrl+L` |

## Configuration

### Change AI Model

1. Open Continue (`Ctrl+Shift+L`)
2. Click the gear icon (Settings)
3. Select different model or add new provider
4. Restart VS Code to apply changes

### Change Settings Directly

Edit `~/.config/continue/config.json` (Linux/macOS) or `%AppData%\continue\config.json` (Windows):

```json
{
  "models": [
    {
      "title": "My Model",
      "provider": "openai",
      "model": "gpt-4",
      "apiKey": "sk-..."
    }
  ],
  "tabAutocompleteModel": {
    "title": "GPT 3.5",
    "provider": "openai",
    "model": "gpt-3.5-turbo",
    "apiKey": "sk-..."
  },
  "allowAnonymousTelemetry": false
}
```

## Supported AI Providers

- **OpenAI**: GPT-4, GPT-3.5-turbo, etc.
- **Anthropic**: Claude 3 Opus, Sonnet, Haiku
- **Google**: Gemini API
- **Ollama**: Local models (Llama, Mistral, etc.)
- **LM Studio**: Local inference
- **Replicate**: Hosted models
- **Custom**: Any OpenAI-compatible API

## Tips & Best Practices

### 1. Be Specific

❌ Bad: "Fix this code"
✅ Good: "Fix the memory leak in the loop by properly closing the file handle"

### 2. Provide Context

- Select relevant code before asking
- Include error messages
- Specify the programming language if unclear

### 3. Use Multiple Turns

```
User: "How does this algorithm work?"
Continue: [Explanation]
User: "Can you make it more efficient?"
Continue: [Optimized version]
```

### 4. Iterate on Code

Don't accept the first suggestion if it's not perfect. Ask for improvements:

```
"This is close, but can you add error handling?"
"Make this more readable with better variable names"
```

## Troubleshooting

### Continue Not Showing

1. Check if it's installed: `Extensions → Continue`
2. Restart VS Code
3. Run with `--agents` flag if needed

### API Key Issues

```
Error: "Invalid API key"
→ Check your API key in settings
→ Make sure it's not expired
→ Verify you're using the right provider
```

### Slow Responses

```
Issue: Continue taking too long
→ Try a faster model (e.g., GPT-3.5 instead of GPT-4)
→ Check your internet connection
→ Check provider status (api.openai.com, etc.)
```

### Code Not Inserting

```
Issue: Suggested code won't insert
→ Make sure the right file is active
→ Check file permissions
→ Try closing and reopening file
```

## Advanced Usage

### Context Window

Continue remembers recent messages. For better results with large codebases:
- Provide file references: `@filename`
- Use specific line numbers
- Keep context focused

### Custom Instructions

Add a `.continue` folder in your project:

```
.continue/
├── instructions.md    # Custom system instructions
└── config.json        # Project-specific config
```

### Disable Telemetry

In `config.json`:
```json
{
  "allowAnonymousTelemetry": false
}
```

## Example Workflows

### Workflow 1: Feature Implementation

```
1. Chat: "Create a function that validates email addresses"
2. Review suggested code
3. Chat: "Add TypeScript types to this"
4. Chat: "Generate tests for this function"
5. Insert complete, tested solution
```

### Workflow 2: Bug Fixing

```
1. Chat: "Why does this throw 'Cannot read property'?"
2. Review explanation and suggested fix
3. Chat: "Test this fix with edge cases"
4. Apply fix
```

### Workflow 3: Code Review

```
1. Select a file or function
2. Chat: "Review this code for security issues"
3. Chat: "Check for performance problems"
4. Apply improvements
```

## Resources

- **Continue Documentation**: [docs.continue.dev](https://docs.continue.dev)
- **Video Tutorials**: [continue.dev/learn](https://continue.dev/learn)
- **Discord Community**: [discord.gg/continue](https://discord.gg/continue)
- **GitHub Issues**: [github.com/continuedev/continue/issues](https://github.com/continuedev/continue/issues)

## Getting Help

1. Check the [Continue Documentation](https://docs.continue.dev)
2. Search [GitHub Issues](https://github.com/continuedev/continue/issues)
3. Ask in the [Discord Community](https://discord.gg/continue)
4. File an issue with:
   - Your OS and VS Code version
   - Continue version
   - Error message or reproduction steps

---

**Happy coding with AI assistance!** 🚀
