import React from "react";
import { useRouter } from "expo-router"; // 1. Usando o hook do Expo Router
import auth, { getAuth, signOut } from "@react-native-firebase/auth";
import * as S from "./styles";
import { SafeAreaView } from "react-native-safe-area-context";

type HeaderProps = {
  headerText?: string;
  isHomeHeader?: boolean;
};

const Header = ({ headerText, isHomeHeader }: HeaderProps) => {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleLogout = async () => {
    const auth = getAuth();

    await signOut(auth);
  };



 return (
   <SafeAreaView>
     {isHomeHeader ? (
       <S.HomeHeaderContainer>
         <S.HomeTitleContaner>
           <S.HeaderTitle>Bem vindo ao</S.HeaderTitle>
           <S.HeaderSubtitle>ListaCompras</S.HeaderSubtitle>
         </S.HomeTitleContaner>
       </S.HomeHeaderContainer>
     ) : (
       <S.HeaderContainer>
         <S.TitleBackButtonContainer>
           <S.BackButton activeOpacity={0.5} onPress={handleBack}>
             <S.BackIcon name="arrow-left" />
           </S.BackButton>
           <S.HeaderText>{headerText}</S.HeaderText>
         </S.TitleBackButtonContainer>
       </S.HeaderContainer>
     )}
   </SafeAreaView>
 );
};

export default Header;
