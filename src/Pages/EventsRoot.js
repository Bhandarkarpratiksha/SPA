import { Outlet } from 'react-router-dom';

import EventsNavigation from '../Components/EventsNavigation';

function EventsRootLayout() {
  return (
    <>
      <EventsNavigation />
      <Outlet />
    </>
  );
}

export default EventsRootLayout;