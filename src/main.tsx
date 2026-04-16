/*
 * @Description: This is a test
 * @Author: WX
 * @Date: 2025-11-10 11:11:59
 * @LastEditors: WX
 * @LastEditTime: 2025-11-10 16:45:33
 */
import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import "@radix-ui/themes/styles.css";
import './styles.css'
import reportWebVitals from './reportWebVitals.ts'
import { RouterProvider } from '@tanstack/react-router'
import { router } from './router.tsx'
import { Theme } from "@radix-ui/themes";

const rootElement = document.getElementById('app')
if (rootElement && !rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <Theme>
        <RouterProvider router={router} />
      </Theme>
    </StrictMode>,
  )
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals()
