import { useNavigationState } from '@react-navigation/native';

export default function useCurrentRoute() {
  const routeName = useNavigationState(
    state => state?.routes[state.index]?.name
  );

  return routeName;
}
