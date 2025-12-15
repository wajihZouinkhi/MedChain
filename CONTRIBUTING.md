# Contributing to MedChain

Thank you for your interest in contributing to MedChain! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Issues

1. **Search existing issues** first to avoid duplicates
2. **Use the issue template** when creating new issues
3. **Provide detailed information** including:
   - Steps to reproduce the problem
   - Expected vs actual behavior
   - Environment details (OS, Node version, etc.)
   - Screenshots or logs if applicable

### Suggesting Features

1. **Check the roadmap** to see if the feature is already planned
2. **Open a feature request** with detailed description
3. **Explain the use case** and why it would be valuable
4. **Consider implementation complexity** and breaking changes

## 🛠️ Development Setup

### Prerequisites

- Node.js (v18 or higher)
- Docker and Docker Compose
- Git

### Getting Started

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/medchain.git
   cd medchain
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd frontend && npm install
   cd ../truffle && npm install
   ```

3. **Start development environment**
   ```bash
   npm start
   ```

4. **Run tests**
   ```bash
   # Frontend tests
   cd frontend && npm test
   
   # Smart contract tests
   cd truffle && npm test
   ```

## 📝 Coding Standards

### General Guidelines

- **Write clear, readable code** with meaningful variable names
- **Add comments** for complex logic
- **Follow existing code style** and patterns
- **Write tests** for new features and bug fixes
- **Update documentation** when needed

### TypeScript/JavaScript

- Use **TypeScript** for type safety
- Follow **ESLint** configuration
- Use **Prettier** for code formatting
- Prefer **const** over **let** when possible
- Use **async/await** over promises when appropriate

### Solidity

- Follow **Solidity style guide**
- Use **NatSpec** comments for functions
- Implement proper **access controls**
- Consider **gas optimization**
- Write comprehensive **tests**

### Git Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Keep commits focused and atomic
   - Write clear commit messages
   - Follow conventional commit format

3. **Test your changes**
   ```bash
   npm test
   ```

4. **Push and create PR**
   ```bash
   git push origin feature/your-feature-name
   ```

### Commit Message Format

Use conventional commits:

```
type(scope): description

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```
feat(frontend): add patient search functionality
fix(contract): resolve temperature validation issue
docs(readme): update installation instructions
```

## 🧪 Testing Guidelines

### Frontend Testing

- **Unit tests** for components and utilities
- **Integration tests** for API interactions
- **Property-based tests** for complex logic
- **Accessibility tests** for UI components

### Smart Contract Testing

- **Unit tests** for individual functions
- **Integration tests** for contract interactions
- **Gas usage tests** for optimization
- **Security tests** for vulnerabilities

### Test Requirements

- **All new features** must include tests
- **Bug fixes** should include regression tests
- **Tests must pass** before PR approval
- **Aim for high coverage** but focus on quality

## 📋 Pull Request Process

### Before Submitting

1. **Ensure all tests pass**
2. **Update documentation** if needed
3. **Check code style** with linting tools
4. **Verify no breaking changes** (or document them)
5. **Rebase on latest main** branch

### PR Description

Include in your PR description:

- **Summary** of changes
- **Motivation** and context
- **Testing** performed
- **Screenshots** for UI changes
- **Breaking changes** if any
- **Related issues** (use "Fixes #123")

### Review Process

1. **Automated checks** must pass
2. **Code review** by maintainers
3. **Testing** in development environment
4. **Documentation** review if applicable
5. **Approval** and merge

## 🏗️ Architecture Guidelines

### Frontend Architecture

- **Component-based** design with React
- **Type-safe** development with TypeScript
- **State management** with React hooks
- **API layer** separation
- **Responsive design** principles

### Smart Contract Architecture

- **Modular design** with clear separation
- **Access control** patterns
- **Event emission** for important actions
- **Gas optimization** considerations
- **Upgrade patterns** when needed

### Security Considerations

- **Input validation** on all user inputs
- **Access control** for sensitive operations
- **Rate limiting** where appropriate
- **Secure communication** with blockchain
- **Data privacy** compliance

## 🎯 Areas for Contribution

### High Priority

- **Bug fixes** and security improvements
- **Performance optimizations**
- **Test coverage** improvements
- **Documentation** enhancements
- **Accessibility** improvements

### Medium Priority

- **New features** from roadmap
- **UI/UX** improvements
- **Developer experience** enhancements
- **Integration** with external services
- **Mobile responsiveness**

### Low Priority

- **Code refactoring**
- **Dependency updates**
- **Build process** improvements
- **Development tooling**
- **Example applications**

## 📚 Resources

### Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [Truffle Documentation](https://trufflesuite.com/docs/)
- [Ethers.js Documentation](https://docs.ethers.io/)

### Learning Resources

- [Ethereum Development](https://ethereum.org/developers/)
- [React Best Practices](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Smart Contract Security](https://consensys.github.io/smart-contract-best-practices/)

## 💬 Communication

### Getting Help

- **GitHub Issues** for bugs and feature requests
- **GitHub Discussions** for questions and ideas
- **Code reviews** for implementation feedback

### Community Guidelines

- **Be respectful** and inclusive
- **Help others** learn and contribute
- **Provide constructive** feedback
- **Follow the code of conduct**

## 🏆 Recognition

Contributors will be recognized in:

- **README.md** contributors section
- **Release notes** for significant contributions
- **GitHub contributors** page
- **Special mentions** for outstanding work

Thank you for contributing to MedChain! 🚀