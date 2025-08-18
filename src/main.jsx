import React from 'react';
import ReactDOM from 'react-dom/client'; // 👈 note the change
import Home from './components/Home';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root')); // 👈 new root API
root.render(
  <React.StrictMode>
    <div className="container">
      <Home />
    </div>
  </React.StrictMode>
);

reportWebVitals();
