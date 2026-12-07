import {Outlet} from 'react-router-dom';
import Sidebar from '../components/sidebar';
import Dashboard from './dashboard';
const Layout = () => {
  return (
    <div className="layout-container">
     <Sidebar/>
     <Dashboard/>
     <Outlet />
    </div>
  )
}
export default Layout