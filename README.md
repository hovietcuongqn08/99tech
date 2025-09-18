# 99tech - Programming Challenges Collection

A collection of programming challenges and solutions implemented in JavaScript, TypeScript, and React.

## 📁 Project Structure

This repository contains three distinct programming problems:

### Problem 1: Sum Calculation Algorithms

**Location:** `problem-1/index.js`

Implements three different approaches to calculate the sum of numbers from 1 to n:

- **Mathematical formula**: `(n * (n + 1)) / 2` - Most efficient O(1)
- **Iterative loop**: Traditional for loop - O(n) time complexity
- **Recursive function**: Recursive approach - O(n) time, O(n) space

### Problem 2: Token Swap Currency Exchange App

**Location:** `problem-2/`

A modern React application built with TypeScript and Vite featuring:

- **Modern UI**: Material-UI components with responsive design
- **Form Management**: Formik for form state and Yup for validation
- **Currency Exchange**: Real-time token/currency conversion
- **Interactive Features**: Swap directions, loading states, error handling
- **TypeScript**: Full type safety throughout the application

**Key Components:**

- `TokenCurrencySwapForm`: Main swap interface
- `ExchangeRate`: Live exchange rate display
- `TokenCurrencySelect`: Currency selection dropdowns
- `SwapButton`: Transaction execution button
- `LoadingState`: Loading UI components

**Technologies:**

- React 18 with TypeScript
- Material-UI (MUI) for components
- Formik + Yup for form handling
- Vite for build tooling
- ESLint for code quality

### Problem 3: Wallet Balance Display Component

**Location:** `problem-3/`

A React component for displaying cryptocurrency wallet balances with:

- **Multi-blockchain Support**: Osmosis, Ethereum, Arbitrum, Zilliqa, Neo
- **Priority-based Sorting**: Custom priority system for blockchain ordering
- **Balance Filtering**: Shows only positive balances with valid priorities
- **USD Value Calculation**: Real-time USD conversion
- **TypeScript Interfaces**: Strongly typed data structures

**Code Review Solutions:**
The `solutions.txt` file contains a comprehensive code review with identified issues and fixes:

- Type safety improvements
- Bug fixes in filtering logic
- Performance optimizations
- React best practices
- Code refactoring suggestions

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Running Problem 2 (React App)

```bash
cd problem-2
npm install
npm run dev
```

The app will be available at `http://localhost:5173`

### Running Individual Problems

- **Problem 1**: Simply run `node problem-1/index.js`
- **Problem 3**: Import the component in a React application

## 📋 Problem Descriptions

### Problem 1: Sum to N

Implement multiple algorithms to calculate the sum of integers from 1 to n, comparing different approaches for efficiency and readability.

### Problem 2: Token Currency Swap

Build a user-friendly interface for swapping between different cryptocurrencies/tokens with real-time exchange rates and validation.

### Problem 3: Wallet Balance Component

Create a component to display wallet balances across multiple blockchains with proper sorting, filtering, and formatting.

## 🛠️ Technologies Used

- **JavaScript/TypeScript**: Core programming languages
- **React**: UI framework for interactive components
- **Material-UI**: Component library for modern UI
- **Formik**: Form state management
- **Yup**: Schema validation
- **Vite**: Fast build tool and dev server
- **ESLint**: Code linting and formatting

## 📈 Learning Objectives

This collection demonstrates:

- Algorithm design and optimization
- Modern React development patterns
- TypeScript for type safety
- UI/UX best practices
- Code review and refactoring techniques
- Component composition and reusability

## 🤝 Contributing

Feel free to contribute by:

- Adding new problems
- Improving existing solutions
- Optimizing algorithms
- Enhancing UI components
- Adding tests and documentation

## 📄 License

This project is for educational purposes. Feel free to use and modify the code as needed.
