// App.jsx
import React from "react";

function App() {
  return (
    // Background only; fixed so it doesn't create extra page height
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#0a0c16]">
      {/* Top-left glow */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-purple-500/30 rounded-full blur-[150px]" />
      {/* Bottom-right glow */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/30 rounded-full blur-[150px]" />
    </div>
  );
}

export default App;
