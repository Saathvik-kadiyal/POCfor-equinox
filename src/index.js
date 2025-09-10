import React from 'react'
import { createRoot } from 'react-dom/client'
import App from "./App.jsx";
import { Provider } from 'react-redux';
import { store } from '../src/store/storeConfig.js';

const container = document.getElementById("root");
const root = createRoot(container);

root.render(
<Provider store={store}>
      <App />
    </Provider>
)