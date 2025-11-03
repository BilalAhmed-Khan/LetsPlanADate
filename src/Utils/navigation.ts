import {
    CommonActions,
    DrawerActions,
    StackActions,
    createNavigationContainerRef,
  } from '@react-navigation/native';
  
  export const navigationRef = createNavigationContainerRef<any>();
  
  export const navigate = (name: string, params?: object) => {
    if (navigationRef.isReady()) {
      navigationRef.navigate(name, params);
    }
  };
  
  export const goBack = () => {
    if (navigationRef.isReady()) {
      navigationRef.dispatch(CommonActions.goBack());
    }
  };
  
  export const toggleDrawer = () => {
    if (navigationRef.isReady()) {
      navigationRef.dispatch(DrawerActions.toggleDrawer());
    }
  };
  
  export const navigateAndSimpleReset = (name: string, index: number = 0) => {
    if (navigationRef.isReady()) {
      navigationRef.dispatch(
        CommonActions.reset({
          index,
          routes: [{name}],
        }),
      );
    }
  };
  
  export const navigateAndReplace = (name: string) => {
    if (navigationRef.isReady()) {
      navigationRef.dispatch(StackActions.replace(name));
    }
  };

  export const resetWithRoutes = (routes: Array<{ name: string; params?: any }>, index: number = routes.length - 1) => {
    if (navigationRef.isReady()) {
      navigationRef.dispatch(
        CommonActions.reset({
          index,
          routes,
        }),
      );
    }
  };
  