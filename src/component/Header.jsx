import { styled, alpha } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import { Link } from 'react-router-dom';

import HomeSharpIcon from '@mui/icons-material/HomeSharp';
import SensorOccupiedIcon from '@mui/icons-material/SensorOccupied';
import Typography from '@mui/material/Typography';
import BuildIcon from '@mui/icons-material/Build';
import CallIcon from '@mui/icons-material/Call';
import InfoIcon from '@mui/icons-material/Info';
import LockOpenIcon from '@mui/icons-material/LockOpen';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: 999,
  backgroundColor: alpha('#ffffff', 0.08),
  border: '1px solid rgba(255,255,255,.15)',
  boxShadow: '0 0 20px rgba(0,0,0,.6)',
  '&:hover': {
    backgroundColor: alpha('#ffffff', 0.16),
    boxShadow: '0 0 25px rgba(0,0,0,.9)',
  },
  marginLeft: theme.spacing(2),
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    width: '260px',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: '#fff',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1.2, 1, 1.2, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
  },
}));

export default function SearchAppBar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        className="bg-black/80 backdrop-blur-2xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,.9)]"
        elevation={0}
      >
        <Toolbar className="flex gap-4">

          {/* Menu */}
          <IconButton color="inherit">
            <MenuIcon />
          </IconButton>

          {/* PORCHYS — DO NOT CHANGE */}
          <Typography
            component="h2"
            sx={{
              fontSize: '3rem',
              backgroundImage: 'url("hero.jpg")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              fontWeight: 900,
              letterSpacing: 3,
              textTransform: 'uppercase',
              animation: 'animate 10s linear infinite',
              textShadow: '0px 0px 30px rgba(255,255,255,.15)',
              '@keyframes animate': {
                to: { backgroundPositionX: '-200px' },
              },
            }}
          >
            PORCHYS
          </Typography>

          {/* LINKS */}
          <div className="hidden md:flex gap-7 ml-6">

            {[
              { to: '/', label: 'Home', icon: <HomeSharpIcon /> },
              { to: '/services', label: 'Services', icon: <BuildIcon /> },
              { to: '/contact', label: 'Contact', icon: <CallIcon /> },
              { to: '/about', label: 'About', icon: <InfoIcon /> },
              { to: '/signin', label: 'Login', icon: <LockOpenIcon /> },
              { to: '/signup', label: 'Sign up', icon: <SensorOccupiedIcon /> },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition
                hover:-translate-y-0.5 hover:scale-[1.04] hover:drop-shadow-[0_0_15px_rgba(255,255,255,.25)]"
              >
                {item.icon}
                {item.label}
              </Link>
            ))}

          </div>

          {/* SEARCH */}
          <Box className="ml-auto">
            <Search>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase placeholder="Search…" />
            </Search>
          </Box>

        </Toolbar>
      </AppBar>
    </Box>
  );
}
