import { useSafeAreaInsets } from "react-native-safe-area-context";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import * as S from "./styles";
import { Colors } from "../../shared/colors";

const OfflineBanner = () => {
  const insets = useSafeAreaInsets();

  return (
    <S.BannerContainer style={{ paddingTop: insets.top + 12 }}>
      <Icon name="wifi-off" size={20} color={Colors.white} />
      <S.BannerText>
        Você está offline. As alterações serão salvas localmente
      </S.BannerText>
    </S.BannerContainer>
  );
};

export default OfflineBanner;
