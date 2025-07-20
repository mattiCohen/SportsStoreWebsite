import Badge from '@mui/material/Badge';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useSelector } from 'react-redux';

const IconeCart = () => {

  const productsInCart = useSelector(state => state.cart.ItemsCart)

  const CalcTotalAmount = () => {

    return productsInCart.reduce((count, p) => count + p.amount, 0);
  }

  const StyledBadge = styled(Badge)(({ theme }) => ({
    '& .MuiBadge-badge': {
      right: -3,
      top: 13,
      border: `2px solid ${theme.palette.background.paper}`,
      backgroundColor:"#61dafb",
      padding: '0 4px',
    },
  }));

  return (
    <IconButton aria-label="cart">
      <StyledBadge badgeContent={CalcTotalAmount()} color="secondary">
        <ShoppingCartIcon></ShoppingCartIcon>
      </StyledBadge>
    </IconButton>
  );
}

export default IconeCart;
