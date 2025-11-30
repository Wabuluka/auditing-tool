---

# ICPAU React Frontend

![CodeRabbit Pull Request Reviews](https://img.shields.io/coderabbit/prs/github/Wabuluka/audit-tool-rev?utm_source=oss&utm_medium=github&utm_campaign=Wabuluka%2Faudit-tool-rev&labelColor=171717&color=FF570A&link=https%3A%2F%2Fcoderabbit.ai&label=CodeRabbit+Reviews)

📌 Overview

This is the frontend of the ICPAU (Institute of Certified Public Accountants of Uganda) project, built with React.
It provides an interactive user interface for managing and accessing ICPAU-related functionalities, ensuring a smooth and responsive user experience.

🌐 Live Application:[http://157.245.161.120:3000/](http://157.245.161.120:3000/)

---

🚀 Features

- ⚡ Built with React (Hooks & Functional Components)
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎨 Styled with Tailwind CSS for consistency and speed
- 🔗 Integration with the ICPAU backend API
- 🧭 Client-side routing using React Router
- 🔒 Authentication & role-based access
- 📊 User dashboards and dynamic data rendering

---

🛠️ Tech Stack

- React
- React Router
- Tailwind CSS
- Axios / Fetch API (for API requests)
- Vite (fast development & build tool)

---

📂 Project Structure

```
icpau-frontend/
│── public/             # Static assets
│── src/
│   ├── assets/         # Images, icons, logos
│   ├── components/     # Reusable UI components
│   ├── layouts/        # Shared layouts (e.g., Navbar, Sidebar)
│   ├── pages/          # Page-level components (Dashboard, Login, etc.)
│   ├── routes/         # React Router configuration
│   ├── services/       # API calls and helpers
│   ├── App.tsx         # Root component
│   └── main.tsx        # Entry point
│── package.json
│── tailwind.config.tsx
│── vite.config.tsx
│── README.md
```

---

⚙️ Installation & Setup

1. Clone the repository

   ```bash
   git clone https://github.com/ICPAU/audit-portal.git
   cd icpau-portal
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Run development server

   ```bash
   npm run dev
   ```

   The app will run at: [http://localhost:5173](http://localhost:5173)

---

🧪 Available Scripts

- `npm run dev` → Start development server
- `npm run build` → Build for production
- `npm run preview` → Preview production build
- `npm run lint` → Check for code issues

---

🔗 API Integration

This frontend communicates with the ICPAU backend.

- Update the base API URL in [http://157.245.161.120:8000/swagger/](http://157.245.161.120:8000/swagger/).
- Ensure the backend server is running before testing features like login, dashboard data, or reports.

---

👩‍💻 Contributing

1. Clone this repository
2. Create a feature branch (`feature/new-module`)
3. Commit your changes
4. Push and open a Pull Request

---

📜 License

This project is for ICPAU and is intended for organizational use only.

---
