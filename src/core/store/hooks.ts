/**
 * Typed Redux hooks for the Annapolis Municipal Digital Experience Platform.
 * Use these instead of plain `useDispatch` and `useSelector` for type safety.
 */
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
