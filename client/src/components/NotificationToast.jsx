import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { hideToast } from '../redux/uiSlice';

export default function NotificationToast() {
  const { message, type, visible } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  // Quand la notification apparaît, on la cache après 3 secondes
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      dispatch(hideToast());
    }, 3000);
    // Nettoyage : on annule le timer si le message change ou si le composant disparaît
    return () => clearTimeout(timer);
  }, [visible, message, dispatch]);

  if (!visible) return null;
  return <div className={`toast ${type}`}>{message}</div>;
}
