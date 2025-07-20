import { useSelector, useDispatch } from 'react-redux';
import { plusAmount, minusAmount, deleteItem, setPlusSumForPayment, setMinusSumForPayment, setSumForPayment, deleteAll, setMinusSumForPaymentChecked } from '../redux/cartSlice';
import { useEffect, useState } from 'react';




const Cart = () => {
    const itemsCart = useSelector(state => state.cart.ItemsCart);
    const totalSum = useSelector(state => state.cart.sumForPayment);
    const dispatch = useDispatch();

    useEffect(() => {
        if (itemsCart.length === 0) {
            dispatch(setSumForPayment(0));
        }
    }, [itemsCart, dispatch]);

    const handleDelete = (id) => {
        dispatch(deleteItem(id));
    };

    const plusProduct = (id, price) => {
        dispatch(plusAmount({ id: id }));
        dispatch(setPlusSumForPayment(price));
    };

    const minusProduct = (id, price) => {
        dispatch(setMinusSumForPayment({ id: id, price: price }));
        dispatch(minusAmount({ id: id }));
    };

    const [showCheckbox, setCheckbox] = useState(false);
    const finish = () => {
        const confirmPayment = window.confirm("האם אתה בטוח שברצונך לשלם?");
        if (confirmPayment) {
            setCheckbox(true);
            dispatch(deleteAll());
            dispatch(setSumForPayment(0));
        }
    };
    const [isChecked, setIsChecked] = useState(false);
    const isCheked = (event) => {
        setIsChecked(event.target.checked);
        if (event.target.checked)
            dispatch(setPlusSumForPayment(45))
        else dispatch(setMinusSumForPaymentChecked());
    };
    const handleChekbox = (event) => {
        if (event.target.cheked) {
            dispatch(deleteAll());
            dispatch(setSumForPayment(0));
        }
    }
    return (
        <div style={{ width: '80%', margin: '0 auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
                {itemsCart.length > 0 && <thead>
                    <tr style={{ backgroundColor: '#f2f2f2', fontSize: '18px', fontWeight: 'bold' }}>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>product</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>title</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>quantity</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>price</th>
                    </tr>
                </thead>
                }
                <tbody>
                    {itemsCart.length > 0 ? (
                        itemsCart.map(item => (
                            <tr key={item.id}>

                                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                                    {item.images && item.images.length > 0 ? (
                                        <img src={item.images[0]} alt={item.name} style={{ width: '50px' }} />
                                    ) : (
                                        <span>No image available</span> 
                                    )}
                                </td>
                                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{item.title}</td>
                                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{item.amount}</td>
                                <td style={{ border: '1px solid #ddd', padding: '8px' }}>₪{item.price}</td>
                                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                                    <button onClick={() => plusProduct(item.id, item.price)}>+</button>
                                    <button onClick={() => minusProduct(item.id, item.price)}>-</button>
                                    <button onClick={() => handleDelete(item.id)}>remove</button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" style={{ textAlign: 'center', padding: '8px' }}>אין פריטים בעגלה</td>
                        </tr>
                    )}
                    <tr>
                        <td colSpan="4" style={{ textAlign: 'right', borderTop: '1px solid #ddd', padding: '8px' }}>
                            <b>Subtotal: {itemsCart.length > 0 ? "₪" + totalSum.toFixed(2) : '0.00'}</b>
                        </td>
                        <td>
                            <button onClick={finish}>for payment and order</button>
                            {showCheckbox && (
                                <input onChange={handleChekbox} />
                            )}
                        </td>
                    </tr>
                    {itemsCart.length > 0 && (
                        <tr>
                            <td colSpan="4" style={{ textAlign: 'right', borderTop: '1px solid #ddd', padding: '8px' }}>
                                <label>
                                    <input type="checkbox" value="₪משלוח עד הבית בתוספת 45" onChange={isCheked}></input>
                                    <b>₪משלוח עד הבית בתוספת 45</b>
                                </label>
                            </td>

                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );

};
export default Cart;
