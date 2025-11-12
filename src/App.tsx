import { TailwindWrapper } from '@/frameworkBinding';
import '@/i18n';
import '@/styles/main.css';
import { Outlet } from 'react-router';

const App = () => (
  <TailwindWrapper>
    <Outlet />
  </TailwindWrapper>
);

export default App;
