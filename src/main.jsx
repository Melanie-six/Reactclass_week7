import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.jsx'
import { createHashRouter, RouterProvider } from 'react-router'
import routes from './routes/index.jsx'
import { Provider } from 'react-redux';
import store from './store/store.js';
import MessageToast from './components/MessageToast.jsx';

const router = createHashRouter(routes);

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <MessageToast />
    <RouterProvider router={router}>
      <App />
    </RouterProvider>
  </Provider>,
)
