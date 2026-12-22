import { HighlightStyleSettings } from "@memshare/sentence";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarInset } from "@/navigation/FloatingTabBar";

export function HighlightStyleScreen() {
  const insets = useSafeAreaInsets();
  const tabInset = useTabBarInset();

  return (
    <HighlightStyleSettings
      contentTopInset={insets.top}
      contentBottomInset={tabInset + 12}
      sheetBottomInset={insets.bottom}
    />
  );
}
