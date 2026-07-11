import { ThemeProvider } from 'components/theme-provider'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { SettingsProvider } from '@/contexts/settings-context.tsx'
import Index from '@/pages/index.tsx'
import NotFound from '@/pages/not-found.tsx'
import OgImage from '@/pages/og-image.tsx'

const App = () => (
  <ThemeProvider defaultTheme="system" storageKey="eqtex-theme">
    <SettingsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/og" element={<OgImage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  </ThemeProvider>
)

export default App
