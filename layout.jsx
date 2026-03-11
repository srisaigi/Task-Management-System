'use client';

import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import Navbar from '@/components/Navbar';
import { store, persistor } from '@/redux/store';
import '@/styles/globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <Navbar />
            {children}
          </PersistGate>
        </Provider>
      </body>
    </html>
  );
}
