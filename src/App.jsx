import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import Homepage from './pages/HomePage';
import AboutUsPage from './pages/AboutUsPage';
import './App.css';
import NewsPage from './pages/NewsPage';
import AdmissionsPage from './pages/AdmissionsPage';
import GroupsAndActivitiesPage from './pages/GroupsAndActivitiesPage';
import ContactPage from './pages/ContactPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Navigate replace to="/" />} />
            <Route path="/homepage" element={<Homepage />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route
              path="/groups-and-activities"
              element={<GroupsAndActivitiesPage />}
            />
            <Route path="/contact" element={<ContactPage />} />
          </Route>
        </Routes>
      </BrowserRouter>

      {/* DevTools must be inside QueryClientProvider */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
