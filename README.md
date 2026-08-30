# React SaaS Admin Dashboard

A modern, responsive, and production-quality Admin Dashboard built with React, Vite, and Tailwind CSS. This project demonstrates clean component architecture, scalable frontend practices, and responsive UI design.

## 🚀 Features

- **Responsive Sidebar**: A slide-out mobile drawer for smaller screens that transitions into a permanent sidebar on desktop.
- **Top Navigation**: Includes interactive dropdowns for the User Profile and Notifications.
- **Dashboard Cards**: Reusable statistics cards displaying key metrics.
- **Recent Activity / Orders Table**: A fully responsive data table showcasing recent orders with dynamic status badges.
- **Light Animations**: Tailwind CSS keyframes for smooth fade-ins and slide-ups when interacting with components.
- **Fully Responsive Layout**: Built with a mobile-first approach using Tailwind's utility classes.

## 🛠️ Technologies Used

- **React 18** (Functional Components & Hooks)
- **Vite** (Next-generation frontend tooling)
- **Tailwind CSS** (Utility-first CSS framework for rapid UI development)
- **Lucide React** (Beautiful and consistent icons)
- **Recharts** (Composable charting library)
- **React Router** (Declarative routing)

## 📂 Folder Structure

```text
src/
├── components/       # Reusable UI components (Sidebar, TopNavbar, Cards)
├── context/          # React Context providers for State Management
├── layouts/          # Page layouts (e.g., DashboardLayout)
├── pages/            # Application pages/views
├── utils/            # Helper functions
└── App.tsx           # Main application routing
```

## 💻 Getting Started

### Prerequisites
Make sure you have Node.js installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Sabesh1/3d-creatORXX.git
   ```
2. Navigate into the directory:
   ```bash
   cd 3d-creatORXX
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Running the App
To start the development server, run:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

### Building for Production
To build the app for production, run:
```bash
npm run build
```
The output will be generated in the `dist/` folder, ready for live deployment.

## 📝 Learning Outcomes

Throughout this project, the following frontend concepts were applied:
- Architecting reusable and decoupled React components.
- Managing local and global state utilizing React Hooks (`useState`, `useContext`).
- Building a seamless, fully responsive user interface.
- Writing scalable CSS leveraging Tailwind utility classes.
