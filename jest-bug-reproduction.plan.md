# Jest Bug Reproduction Repository Plan

## Overview

Create a minimal reproduction repository demonstrating the bug where Jest's `--selectProjects` flag ignores file path arguments on Windows, causing all tests to run instead of just the specified file.

## System Requirements

**Target Environment:**

- Platform: Windows 10/11
- Node.js: v22.11.0 or higher
- Package Manager: pnpm 10.15.0 (or npm/yarn)
- Shell: PowerShell

**Dependencies:**

- Jest: 29.7.0
- TypeScript: Latest stable
- ts-jest: Latest compatible with Jest 29.7.0

## Repository Structure

```
jest-selectprojects-windows-bug/
├── README.md
├── package.json
├── jest.config.js
├── .gitignore
└── src/
    ├── __tests__/
    │   ├── example-one.test.ts
    │   ├── example-two.test.ts
    │   └── example-three.test.ts
    └── utils.ts
```

## File Contents

### 1. package.json

```json
{
  "name": "jest-selectprojects-windows-bug",
  "version": "1.0.0",
  "description": "Minimal reproduction of Jest --selectProjects ignoring file paths on Windows",
  "scripts": {
    "test": "jest --selectProjects unit",
    "test:specific": "jest --selectProjects unit src/__tests__/example-one.test.ts",
    "test:workaround": "jest --testPathPattern=example-one"
  },
  "devDependencies": {
    "@types/jest": "^29.5.0",
    "jest": "^29.7.0",
    "ts-jest": "^29.1.0",
    "typescript": "^5.0.0"
  }
}
```

### 2. jest.config.js

```javascript
module.exports = {
  projects: [
    {
      displayName: 'unit',
      preset: 'ts-jest',
      testEnvironment: 'node',
      testMatch: ['<rootDir>/src/**/__tests__/**/*.test.ts'],
    }
  ]
};
```

### 3. tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src/**/*"]
}
```

### 4. .gitignore

```
node_modules/
coverage/
*.log
.DS_Store
```

### 5. src/utils.ts

```typescript
export function add(a: number, b: number): number {
  return a + b;
}

export function multiply(a: number, b: number): number {
  return a * b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}
```

### 6. src/**tests**/example-one.test.ts

```typescript
import { add } from '../utils';

describe('Example One Test Suite', () => {
  test('should add two numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('should add negative numbers', () => {
    expect(add(-2, -3)).toBe(-5);
  });

  test('should add zero', () => {
    expect(add(5, 0)).toBe(5);
  });
});
```

### 7. src/**tests**/example-two.test.ts

```typescript
import { multiply } from '../utils';

describe('Example Two Test Suite', () => {
  test('should multiply two numbers', () => {
    expect(multiply(2, 3)).toBe(6);
  });

  test('should multiply negative numbers', () => {
    expect(multiply(-2, -3)).toBe(6);
  });

  test('should multiply by zero', () => {
    expect(multiply(5, 0)).toBe(0);
  });
});
```

### 8. src/**tests**/example-three.test.ts

```typescript
import { subtract } from '../utils';

describe('Example Three Test Suite', () => {
  test('should subtract two numbers', () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test('should subtract negative numbers', () => {
    expect(subtract(-2, -3)).toBe(1);
  });

  test('should subtract zero', () => {
    expect(subtract(5, 0)).toBe(5);
  });
});
```

### 9. README.md

````markdown
# Jest --selectProjects Windows Bug Reproduction

Minimal reproduction of Jest bug where `--selectProjects` ignores file path arguments on Windows.

## Environment

- Platform: Windows 10/11
- Node.js: v22.11.0
- Jest: 29.7.0
- Package Manager: pnpm 10.15.0
- Shell: PowerShell

## Issue Description

When using `--selectProjects` with a file path argument on Windows, Jest ignores the file path and runs all tests in the selected project instead of just the specified file.

## Setup

```bash
pnpm install
````

## Reproduction Steps

### 1. Run all tests (baseline)

```bash
pnpm test
```

**Expected Output:**

```
Test Suites: 3 passed, 3 total
Tests:       9 passed, 9 total
```

### 2. Attempt to run a single test file (BUG)

```bash
pnpm run test:specific
# Or manually: jest --selectProjects unit src/__tests__/example-one.test.ts
```

**Expected Output:**

```
Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
```

**Actual Output (BUG):**

```
Test Suites: 3 passed, 3 total
Tests:       9 passed, 9 total
```

The file path argument is completely ignored.

### 3. Use workaround with --testPathPattern

```bash
pnpm run test:workaround
# Or manually: jest --testPathPattern=example-one
```

**Output (WORKS):**

```
Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
```

This correctly runs only the specified test file.

## Conclusion

The bug demonstrates that `--selectProjects` ignores file path arguments on Windows, requiring the use of `--testPathPattern` as a workaround.

## Related Links

- Jest Issue: [To be filed]
- Jest Version: 29.7.0

```

## Setup Instructions

1. Create repository directory
2. Initialize git: `git init`
3. Create all files with the content specified above
4. Install dependencies: `pnpm install`
5. Run reproduction steps from README.md
6. Verify the bug exists on Windows
7. Create GitHub repository and push
8. Link repository in Jest bug report

## Verification Checklist

- [ ] All 3 test files exist with 3 tests each (9 tests total)
- [ ] `pnpm test` runs all 9 tests
- [ ] `pnpm run test:specific` runs all 9 tests (BUG - should run 3)
- [ ] `pnpm run test:workaround` runs only 3 tests (WORKS)
- [ ] README clearly documents expected vs actual behavior
- [ ] Repository includes system/version information