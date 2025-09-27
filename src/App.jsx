// App.jsx
import React from "react";

function App() {
  return (
    <div className="relative min-h-screen text-white">
      {/* 🔮 Fixed Background */}
      <div className="fixed inset-0 bg-[#0a0c16] -z-10 overflow-hidden">
        {/* Top-left glow */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-purple-500/30 rounded-full blur-[150px]" />
        {/* Bottom-right glow */}
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/30 rounded-full blur-[150px]" />
      </div>
    </div>
  );
}

export default App;
