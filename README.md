# CNAPP Dashboard

A responsive React-based dashboard for visualizing cloud security information across CSPM, CWPP, and container registry scan categories. The application supports dynamic widget management, category-based organization, and widget search.

## Live Demo

[View the CNAPP Dashboard](https://polite-cuchufli-bb92dd.netlify.app/dashboard-v2)

---

## Dashboard Screenshots

### 1. Home Page

![Home Page](./src/assets/Home_page_view.png)

### 2. Dashboard Overview

![Dashboard Overview](./src/assets/Dashboard_view.png)

### 3. Add and Manage Widgets

![Add Widget Panel](./src/assets/Add_widget_view.png)

### 4. Search and Filter Widgets

![Widget Search](./src/assets/Search_filter_view.png)

---

## Features

### Dashboard and Widget Management

- **Category-based dashboards:** Organizes widgets under CSPM, CWPP, and Registry Scan categories.
- **Dynamic widget management:** Add custom widgets with a title and text, and remove widgets when they are no longer required.
- **Widget visibility controls:** Show or hide available widgets using the widget management panel.
- **Cross-category search:** Search for widgets by title across dashboard categories.
- **Data visualizations:** Displays dashboard information using donut charts, line charts, and registry scan visualizations.

### User Interface

- **Responsive layout:** Adapts to different screen sizes using Tailwind CSS.
- **Navigation:** Provides navigation between the home page and dashboard.
- **Reusable components:** Uses separate components for dashboard widgets and widget management.
- **Interactive controls:** Provides controls for adding, removing, searching, and managing widgets.

### Technical Implementation

- **State management:** Uses Redux Toolkit to manage dashboard widget and search state.
- **Routing:** Uses React Router for client-side navigation.
- **Configuration-driven rendering:** Uses JSON data to define dashboard categories and their initial widgets.
- **Component-based architecture:** Separates pages, reusable components, and Redux logic.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface development |
| Vite | Development server and production build |
| JavaScript | Application logic |
| Redux Toolkit | State management |
| React Redux | Connecting React components to the Redux store |
| React Router | Client-side routing |
| Tailwind CSS | Styling and responsive layouts |
| Recharts | Charts and data visualizations |
| Lucide React / React Icons | Icons |

---

## Getting Started

### Prerequisites

- Node.js (LTS version recommended)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/premasagarbontula/CNAPP_Dashboard.git Dashboard
   ```

2. Navigate to the project directory:

   ```bash
   cd Dashboard
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal (Vite uses `http://localhost:5173` by default).

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the local development server |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint checks |

---

## Usage

### Accessing the Dashboard

1. Open the application.
2. Select **Go to Dashboard V2** from the home page.
3. Explore the CSPM, CWPP, and Registry Scan dashboard categories.

### Managing Widgets

- **Add a widget:** Select **Add Widget** within a dashboard category, enter a title and optional text, and add it to the dashboard.
- **Remove a widget:** Use the remove control on the widget or remove it from the widget management panel.
- **Show or hide a widget:** Use the checkbox controls in the widget management panel.
- **Search widgets:** Enter a widget title in the navigation search field to filter matching widgets.

---

## Project Structure

```text
src/
├── assets/
│   └── dashboard screenshots
├── components/
│   ├── AddWidgetPanel.jsx
│   ├── CSPMDashboardWidget.jsx
│   ├── CWPPDashboardWidget.jsx
│   ├── Navbar.jsx
│   └── RegistryScanWidget.jsx
├── pages/
│   ├── Dashboard.jsx
│   └── Home.jsx
├── redux/
│   ├── searchSlice.js
│   ├── store.js
│   └── widgetSlice.js
├── App.jsx
└── dashboard.json
```

---

## Contributing

Contributions are welcome. To contribute:

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Commit your changes:

   ```bash
   git commit -m "Describe your changes"
   ```

4. Push the branch to your fork:

   ```bash
   git push origin feature/your-feature-name
   ```

5. Open a Pull Request.

---

## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.

---

Developed using React and modern frontend technologies.
