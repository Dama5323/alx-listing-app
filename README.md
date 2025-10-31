# ALX Listing App

## Project Overview

The ALX Listing App is a modern Airbnb clone project built with Next.js, TypeScript, and TailwindCSS. This initial milestone focuses on setting up a well-organized and scalable codebase for building a dynamic, responsive, and user-friendly property listing page.

## Project Goals

- Scaffold a production-ready Next.js application
- Implement TypeScript for type safety and maintainability
- Configure TailwindCSS for responsive and accessible UI components
- Establish a clean folder structure following industry best practices
- Create reusable components for scalability

## Tech Stack

- **Framework**: Next.js 13+ (Pages Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Linting**: ESLint

## Project Structure
alx-listing-app/
├── components/ # Reusable React components
│ └── common/ # Shared components (Card, Button, etc.)
├── interfaces/ # TypeScript type definitions
├── constants/ # Application constants and configuration
├── pages/ # Next.js pages and routing
├── public/ # Static assets
│ └── assets/ # Images, icons, and other media files
├── styles/ # Global styles and TailwindCSS imports
└── README.md # Project documentation



## Key Features

- **Reusable Components**: Modular Card and Button components
- **Type Safety**: Comprehensive TypeScript interfaces
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Clean Architecture**: Well-organized folder structure

## Getting Started

### Prerequisites

- Node.js 16+ installed locally
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd alx-listing-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to http://localhost:3000

### Available Scripts
- npm run dev - Start development server

- npm run build - Build for production

- npm run start - Start production server

- npm run lint - Run ESLint

### Component Documentation
### Card Component
Displays property information with image, title, description, price, rating, and action button.

### Button Component
Reusable button with multiple variants (primary, secondary, outline) and sizes.

### Contributing
Please follow the established code style and folder structure when contributing to this project.

### License
This project is part of the ALX program.