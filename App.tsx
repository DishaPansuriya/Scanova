import { NavigationContainer } from "@react-navigation/native"
import MyStack from "./src/navigators/routes"
import { name as appName } from './app.json';
import { AppRegistry } from "react-native";

const App = () => {
  return (
    <NavigationContainer>
      <MyStack />
    </NavigationContainer>
  )
}
AppRegistry.registerComponent(appName, () => App);
export default App