


import { AppProvider } from '@toolpad/core/AppProvider';
import { DashboardLayout } from '@toolpad/core/DashboardLayout';

import { GetNavigation } from './GetNavigation';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';




function Layout() {

    const NAVIGATION = GetNavigation()

    const location = useLocation()

    const navigate = useNavigate()

    const router = {
        pathName: location.pathname,
        navigate: (path) => navigate(path)
    }
    return (
        // Remove this provider when copying and pasting into your project.
        <AppProvider
            navigation={NAVIGATION}
            router={router}

            branding={{ title: "Smart Campus", logo: <></> }}
        >
            <DashboardLayout>
              <Outlet/>
            </DashboardLayout>
        </AppProvider>


    );
}



export default Layout;
