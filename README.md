# Unit Tests

A TypeScript project set up with Jest for writing and running unit tests.

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd algo-unit-tests
```

2. Install dependencies:
```bash
npm install
```

This will install all the necessary dependencies including:
- `typescript` - TypeScript compiler
- `jest` - Testing framework
- `ts-jest` - Jest transformer for TypeScript
- `@types/jest` - TypeScript definitions for Jest
- `@types/node` - TypeScript definitions for Node.js

## Project Structure

```
algo-unit-tests/
├── src/                    # Source TypeScript files
│   ├── *.ts               # Algorithm implementations
│   └── *.test.ts          # Unit tests
├── node_modules/          # Dependencies
├── package.json           # Project configuration
├── tsconfig.json          # TypeScript configuration
├── jest.config.js         # Jest configuration
└── README.md              # This file
```

## Running Tests

### Run all tests once:
```bash
npm test
```

### Run tests in watch mode (auto-rerun on file changes):
```bash
npm run test:watch
```