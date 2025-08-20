import './global-shim';
import { AppRegistry } from 'react-native';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

AppRegistry.registerComponent('WebApp', () => App);
const rootTag = document.getElementById('root');
const root = createRoot(rootTag!);
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
