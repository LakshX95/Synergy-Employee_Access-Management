# Contributing to Synergy Employee Access Management

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/synergy-employee-access-management.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test your changes thoroughly
6. Commit with clear messages: `git commit -m "Add: feature description"`
7. Push to your fork: `git push origin feature/your-feature-name`
8. Open a Pull Request

## Development Guidelines

### Code Style

- Use consistent indentation (2 spaces)
- Follow React best practices
- Use meaningful variable and function names
- Add comments for complex logic
- Keep components focused and reusable

### Component Structure

```javascript
// 1. Imports
import { useState } from 'react';

// 2. Component definition
const ComponentName = ({ props }) => {
  // 3. State and hooks
  const [state, setState] = useState();

  // 4. Event handlers
  const handleEvent = () => {};

  // 5. Render
  return <div>...</div>;
};

// 6. Export
export default ComponentName;
```

### Commit Messages

Use clear, descriptive commit messages:
- `Add: new feature description`
- `Fix: bug description`
- `Update: what was updated`
- `Refactor: what was refactored`
- `Docs: documentation changes`

### Testing

- Test all new features thoroughly
- Verify role-based auto-population works correctly
- Check VPN IP assignment logic
- Test export functionality
- Ensure responsive design works

## Feature Requests

- Open an issue describing the feature
- Explain the use case and benefits
- Discuss implementation approach
- Wait for approval before starting work

## Bug Reports

When reporting bugs, include:
- Clear description of the issue
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots if applicable
- Browser and OS information

## Pull Request Process

1. Update README.md with details of changes if needed
2. Update documentation for new features
3. Ensure all tests pass
4. Request review from maintainers
5. Address review feedback
6. Wait for approval and merge

## Questions?

Open an issue with the "question" label or reach out to the maintainers.

Thank you for contributing! 🎉
