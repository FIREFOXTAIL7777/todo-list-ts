import * as React from 'react';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import { Settings } from 'lucide-react';
import type { Theme } from '../App';

const options = [
  {
    name: 'paper-White',
    value: 'paper-white',
  },
  {
    name: 'paper-Yellow',
    value: 'paper-yellow',
  },
  {
    name: 'paper-Kraft',
    value: 'paper-kraft',
  },
];

type ThemeProp = {
  setTheme: (theme: Theme) => void;
};

export default function SimpleListMenu({ setTheme }: ThemeProp) {
  const [rotated, setRotated] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [selectedIndex, setSelectedIndex] = React.useState(1);
  const open = Boolean(anchorEl);
  const handleClickListItem = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuItemClick = (
    event: React.MouseEvent<HTMLElement>,
    index: number,
  ) => {
    setSelectedIndex(index);
    setAnchorEl(null);
    setRotated(false);
  };

  const handleClose = () => {
    setAnchorEl(null);
    if (rotated === true) setRotated(false);
  };

  const handleRotate = () => {
    if (rotated === false) setRotated(true);
  };

  return (
    <div className="self-end mr-5">
      <List component="nav" aria-label="Device settings">
        <ListItemButton
          id="lock-button"
          aria-haspopup="listbox"
          aria-controls="lock-menu"
          aria-label="Setting"
          aria-expanded={open}
          disableRipple
          sx={{
            // '&:hover': { backgroundColor: 'transparent' },
            width: 'fit-content',
            flexGrow: 0,
            padding: 0.5,
          }}
          onClick={handleClickListItem}
        >
          <Settings
            size={36}
            onClick={handleRotate}
            color="black"
            className={`self-end transition-transform duration-400 ease-in-out ${rotated ? 'rotate-90' : 'rotate-0'} `}
          />
        </ListItemButton>
      </List>
      <Menu
        id="lock-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': 'lock-button',
            role: 'listbox',
          },
        }}
      >
        {options.map((option, index) => (
          <MenuItem
            key={option.name}
            selected={index === selectedIndex}
            onClick={(event) => {
              handleMenuItemClick(event, index);
              setTheme(option.value as Theme);
            }}
          >
            {option.name}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}
