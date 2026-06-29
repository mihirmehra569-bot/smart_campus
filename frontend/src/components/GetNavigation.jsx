import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import LogoutIcon from '@mui/icons-material/Logout';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CampaignIcon from '@mui/icons-material/Campaign';
import StadiumIcon from '@mui/icons-material/Stadium';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import ThumbsUpDownIcon from '@mui/icons-material/ThumbsUpDown';

export const GetNavigation = (role) => {
  if (role === "admin") {
    return [
      {
        segment: 'admin',
        title: 'Lectures',
        icon: <AutoStoriesIcon />,
      },
      {
        segment: 'admin/attendence',
        title: 'Attendence',
        icon: <PeopleAltIcon />,
      },
      {
        segment: 'admin/notice',
        title: 'Notice',
        icon: <CampaignIcon />,
      },
      {
        segment: 'admin/events',
        title: 'Events',
        icon: <StadiumIcon />,
      },
      {
        segment: 'admin/feedback',
        title: 'Feedback',
        icon: <ThumbsUpDownIcon />,
      },
      {
        kind: 'divider',
      },
      {
        segment: 'admin/logout',
        title: 'Logout',
        icon: <LogoutIcon />,
      },
    ];
  }

  // Student Navigation
  return [
    {
      segment: '',
      title: 'Lectures',
      icon: <AutoStoriesIcon />,
    },
    {
      segment: 'attendence',
      title: 'Attendence',
      icon: <PeopleAltIcon />,
    },
    {
      segment: 'time-table',
      title: 'Time table',
      icon: <CalendarMonthIcon />,
    },
    {
      segment: 'notice',
      title: 'Notice',
      icon: <CampaignIcon />,
    },
    {
      segment: 'events',
      title: 'Events',
      icon: <StadiumIcon />,
    },
    {
      segment: 'assignments',
      title: 'Assigments',
      icon: <LibraryBooksIcon />,
    },
    {
      segment: 'feedback',
      title: 'Feedback',
      icon: <ThumbsUpDownIcon />,
    },
    {
      kind: 'divider',
    },
    {
      segment: 'logout',
      title: 'Logout',
      icon: <LogoutIcon />,
    },
  ];
};