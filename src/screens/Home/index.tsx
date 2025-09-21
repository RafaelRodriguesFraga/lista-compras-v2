import React, { useState } from "react";
import { ActivityIndicator, ToastAndroid, View, KeyboardAvoidingView } from "react-native";
import { useRouter } from "expo-router";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";

import * as S from "./styles";
import { Colors } from "../../shared/colors";
import Label from "../../components/Label";
import InputText from "../../components/InputText";
import { showToast } from "../../shared/functions";
import firestore, { addDoc, collection, FieldValue, getFirestore, serverTimestamp } from "@react-native-firebase/firestore";
import Modal from "../../components/Modal";
import Button from "../../components/Button";
import { getApp } from "@react-native-firebase/app";

const HomeScreen = () => {
  const router = useRouter();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(false);

  const app = getApp();
  const db = getFirestore(app);

  const handleNavigation = (route: string) => {
    router.push(route);
  };

  const handleSaveCategory = async () => {
    if (!categoryName.trim()) {
      showToast("O nome da categoria é obrigatório", ToastAndroid.SHORT);
      return;
    }
    setLoading(true);
    try {
      const categoriesCollectionRef = collection(db, "categories");

      await addDoc(categoriesCollectionRef, {
        name: categoryName,
        createdAt: serverTimestamp(),
      });

      showToast("Categoria salva com sucesso!", ToastAndroid.SHORT);
      setCategoryName("");
      setIsModalVisible(false);
    } catch (error: any) {
      console.error("Erro ao salvar categoria: ", error);
      showToast(`Erro ao salvar a categoria: ${error.message}`, ToastAndroid.SHORT);
    } finally {
      setLoading(false);
    }
  };

  return (
    <S.ScrollViewContainer>
      <S.CardContent>
        <S.Card onPress={() => handleNavigation("/add-product")}>
          <S.CardIconContainer>
            <Icon name="plus-circle" size={30} color={Colors.green1} />
          </S.CardIconContainer>

          <S.CardTextContainer>
            <S.CardTitle>Adicionar Produto</S.CardTitle>
            <S.CardDescription>Cadastre um novo produto no seu catálogo.</S.CardDescription>
          </S.CardTextContainer>
        </S.Card>

        <S.Card onPress={() => setIsModalVisible(true)}>
          <S.CardIconContainer>
            <Icon name="tag-plus" size={30} color={Colors.green1} />
          </S.CardIconContainer>

          <S.CardTextContainer>
            <S.CardTitle>Adicionar Categoria</S.CardTitle>
            <S.CardDescription>Organize seus produtos criando novas categorias.</S.CardDescription>
          </S.CardTextContainer>
        </S.Card>
      </S.CardContent>

      <Modal visible={isModalVisible} headerTitle="Nova Categoria" showModal={setIsModalVisible}>
        <Label text="Nome" />
        <InputText 
            placeholder="Ex: Limpeza, Laticínios, etc." 
            placeholderTextColor={Colors.grey1} 
            value={categoryName} 
            onChangeText={setCategoryName} iconName="tag-outline" />

        <Button onPress={handleSaveCategory} buttonText={loading ? <ActivityIndicator color={Colors.white} /> : "Adicionar"} />
      </Modal>
    </S.ScrollViewContainer>
  );
};

export default HomeScreen;
