import  ReactDOM from 'react-dom/client'
import App from './App'
import { Provider } from 'react-redux'
import { store } from './store'

import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// small CSS file that provides cross-browser consistency in the default styling of HTM
// import 'normalize.css' in index.js SET BEFORE 'index.css'
import ThemeToggle from './components/ThemeToggle'
import 'normalize.css'
import './index.css'
import 'react-toastify/dist/ReactToastify.css'
import React from 'react'

const queryClient = new QueryClient()
async function enableMocking() {
  if (process.env.NODE_ENV === 'development') {
    const { worker } = await import('./mocks/browser')
    await worker.start()
  }
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <Provider store={store}>
      <ThemeToggle>
        <QueryClientProvider client={queryClient}>
          <App />
          <ReactQueryDevtools initialIsOpen={true} />
        </QueryClientProvider>
      </ThemeToggle>
    </Provider>
    </React.StrictMode>
  )
})
