// App.tsx
import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ForumContent from "./components/ForumContent";
import AuthCallback from "./components/AuthCallback";
import LoginButton from "./components/LoginButton";
import { AuthProvider, useAuth } from "./context/AuthContext";
import type { JSX } from "react/jsx-dev-runtime";

type TabType = "home" | "forums" | "members" | "about";

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const { user, logout, isAuthenticated } = useAuth();

  const renderContent = (): JSX.Element => {
    switch (activeTab) {
      case "home":
        return (
          <div>
            <h1 className="text-3xl font-bold mb-4">Welcome Home</h1>
            {isAuthenticated() ? (
              <p>Welcome back, {user?.username}!</p>
            ) : (
              <p>Please login to access the forums.</p>
            )}
          </div>
        );
      case "forums":
        return isAuthenticated() ? (
          <ForumContent />
        ) : (
          <div>
            <h1 className="text-3xl font-bold mb-4">Forums</h1>
            <p>Please login to view the forums.</p>
            <div className="mt-4">
              <LoginButton />
            </div>
          </div>
        );
      case "members":
        return (
          <div>
            <h1 className="text-3xl font-bold mb-4">Members</h1>
            <p>View all forum members here.</p>
          </div>
        );
      case "about":
        return (
          <div>
            <h1 className="text-3xl font-bold mb-4">About Us</h1>
            <p>Learn more about our community.</p>
          </div>
        );
      default:
        return (
          <div>
            <h1 className="text-3xl font-bold mb-4">Welcome Home</h1>
            <p>Welcome to Rooftops & Alleys Forums!</p>
          </div>
        );
    }
  };

  return (
    <div className="bg-linear-to-b from-stone-200 to-stone-300 min-h-screen w-screen">
      <nav className="bg-neutral-800 p-2 h-fit w-full flex justify-between items-center shadow-xl shadow-orange-200 text-neutral-100 sticky top-0 z-10">
        <h1 className="text-3xl font-bold text-shadow-2xsm">
          Rooftops & Alleys Forums
        </h1>
        <div className="flex items-center gap-6">
          <ul className="text-lg font-medium flex gap-4">
            <li
              className="hover:scale-[1.05] hover:cursor-pointer hover:text-orange-500 transition-transform duration-200 ease-in-out"
              onClick={() => setActiveTab("home")}
            >
              Home
            </li>
            <li
              className="hover:scale-[1.05] hover:cursor-pointer hover:text-orange-500 transition-transform duration-200 ease-in-out"
              onClick={() => setActiveTab("forums")}
            >
              Forums
            </li>
            <li
              className="hover:scale-[1.05] hover:cursor-pointer hover:text-orange-500 transition-transform duration-200 ease-in-out"
              onClick={() => setActiveTab("members")}
            >
              Members
            </li>
            <li
              className="hover:scale-[1.05] hover:cursor-pointer hover:text-orange-500 transition-transform duration-200 ease-in-out"
              onClick={() => setActiveTab("about")}
            >
              About
            </li>
          </ul>

          {isAuthenticated() ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {user?.avatar && (
                  <img
                    src={`https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png`}
                    alt="avatar"
                    className="w-8 h-8 rounded-full"
                  />
                )}
                <span className="font-medium">{user?.username}</span>
              </div>
              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
              >
                Logout
              </button>
            </div>
          ) : (
            <LoginButton />
          )}
        </div>
      </nav>
      <main className="mt-8 bg-slate-200 min-h-screen mx-4 rounded-lg shadow-2xl p-8">
        {renderContent()}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppContent />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
