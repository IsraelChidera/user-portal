# PMAT User Portal

## Overview

PMAT (Property Management and Tenancy) User Portal is a web application that connects property managers and tenants. The platform allows tenants to search for properties, view details, and apply for rentals, while property managers can list properties and manage applications.

## Features

### For Tenants
- Browse property listings with search and filter options
- View properties near your location
- Save favorite properties
- Apply for rentals
- Manage applications
- Messaging system to communicate with property managers

### For Property Managers/Companies
- Dashboard with property management overview
- List and manage properties
- Review and respond to applications
- Messaging system to communicate with tenants
- Analytics and reporting

## Tech Stack

- **Frontend**: React, React Router, TailwindCSS
- **State Management**: React Hooks
- **Styling**: TailwindCSS with custom components
- **Mock API**: Custom mock API service for development

## Project Structure

```
src/
├── app/                  # App-level components
├── assets/               # Static assets (images, fonts, etc.)
├── components/           # Reusable UI components
├── layout/               # Layout components (auth, dashboard)
├── pages/                # Page components
│   ├── auth/             # Authentication pages
│   ├── dashboard/        # Dashboard pages
│   └── front/            # Front-facing pages
├── routes/               # Routing configuration
├── services/             # API services
│   └── mock/             # Mock data and API services
└── utils/                # Utility functions
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```
git clone https://gitlab.com/invoge/pmat/frontend/user-portal.git
cd user-portal
```

2. Install dependencies:
```
npm install
# or
yarn install
```

3. Start the development server:
```
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the app for production
- `npm run lint` - Run ESLint to check for code issues
- `npm run preview` - Preview the production build locally

## Mock Data

The application currently uses mock data for development purposes. The mock data includes:

- Property listings with details, images, and amenities
- User profiles for both tenants and property managers
- Mock API services that simulate backend functionality

In a production environment, these would be replaced with actual API calls to a backend service.

## Design

The UI design is based on Figma mockups located in the `docs/designs` directory. The application follows a clean, modern design with a focus on usability and conversion.

## Contributing

1. Create a feature branch from `main`
2. Make your changes
3. Submit a merge request

## License

This project is proprietary and confidential.

## Project Status

This project is currently in active development.
