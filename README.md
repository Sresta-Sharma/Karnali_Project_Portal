# Karnali PIMS - Project Information Management System

An interactive digital portal for visualizing and managing development projects in Karnali Province of Nepal. This web application serves as a comprehensive platform to identify enabling factors of development supported by development partners in the Karnali region.

## Tech Stack

- **React 19** - Modern UI library for building the user interface
- **Vite** - Fast build tool and development server
- **Tailwind CSS 4** - Utility-first CSS framework for styling
- **ESLint** - Code quality and consistency

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd test2
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Build the project for production
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview the production build locally

## Project Structure

```
src/
├── components/
│   ├── HeroSection.jsx      # Main header and hero content
│   ├── AboutSection.jsx     # Project information and objectives
│   ├── DataSourceCard.jsx   # Data source displays
│   ├── MapSection.jsx       # Interactive map component
│   └── Footer.jsx           # Footer section
├── assets/
│   └── images/              # Project images and icons
├── App.jsx                  # Main application component
├── main.jsx                 # Application entry point
└── index.css               # Global styles

```

## Contributing

This project is part of the Naxa Internship program.
