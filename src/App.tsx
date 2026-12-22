import { StatusBar } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AppRoot } from "@/components/AppRoot";
import { SheetProvider } from "@/components/SheetProvider";
import { RootNavigator } from "@/navigation/RootNavigator";
import { colors } from "@/theme";

function App() {
  return (
    <AppRoot>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
        <SheetProvider>
          <RootNavigator />
        </SheetProvider>
      </SafeAreaProvider>
    </AppRoot>
  );
}

export default App;
