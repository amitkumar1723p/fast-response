import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import AppStack from "./AppStack";
import TechnicianLogin from "./TechnicianLogin";
import CustomDrawer from "../components/Drawer/CustomDrawer";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
    return (
        <Drawer.Navigator
            drawerPosition="right"
            drawerContent={(props) => <CustomDrawer {...props} />}
            screenOptions={{
                headerShown: false,
                drawerType: "front",
                overlayColor: "rgba(0,0,0,0.3)",
                swipeEnabled: false,      // ❌ swipe se open nahi
                gestureEnabled: false,   // ❌ back / gesture se bhi nahi
            }}
        >
           <Drawer.Screen name="TechAuthStack" component={TechnicianLogin} />
             <Drawer.Screen name="AppStack" component={AppStack} />
             
            
        </Drawer.Navigator>
    );
}
