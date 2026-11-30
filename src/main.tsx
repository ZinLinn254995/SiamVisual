import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {ProductTitleTooltipProvider} from './components/ProductNameTooltip.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <ProductTitleTooltipProvider>
    <App />
  </ProductTitleTooltipProvider>
);
