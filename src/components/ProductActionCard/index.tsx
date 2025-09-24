import React, { useState } from "react";
import { useRouter } from "expo-router";
import * as S from "./styles";
import { View, Alert, ToastAndroid } from "react-native";

import { getApp } from "@react-native-firebase/app";
import firestore, { getFirestore, collection, doc, setDoc, serverTimestamp } from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";

import { makeRandomId, showToast } from "../../shared/functions";
import { useActiveList } from "../../contexts/ActiveListContext";
import { Colors } from "../../shared/colors";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";

const app = getApp();
const db = getFirestore(app);

interface Product {
  id: string;
  shortName: string;
  name: string;
  categoryName: string;
  imageUrl: string;
}
type CardProps = { product: Product };

const ProductActionCard = ({ product }: CardProps) => {
  const router = useRouter();
  const { activeListId } = useActiveList();

  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState("");

  const handleAddToCart = async () => {
    if (!price || parseFloat(price.replace("R$", "").replace(".", "").replace(",", ".")) <= 0) {
      return Alert.alert("Atenção", "Por favor, informe um preço válido.");
    }
    if (!activeListId) {
      return Alert.alert("Nenhuma Lista Ativa", "Por favor, selecione uma lista de compras primeiro.");
    }

    try {
      // 2. Pegamos os dados necessários
      const priceNumber = parseFloat(price.replace("R$", "").replace(".", "").replace(",", "."));
      const productDocumentId = makeRandomId(20);
      const user = auth().currentUser;

      const productData = {
        id: productDocumentId,
        listId: activeListId,
        userId: user ? user.uid : null,
        name: product.shortName,
        productPrice: priceNumber,
        quantity: quantity,
        total: priceNumber * quantity,
        imageUrl: product.imageUrl,
        createdAt: serverTimestamp(), // Adicionando a data de criação
      };

      const listProductRef = doc(db, "lists", activeListId, "products", productDocumentId);

      await setDoc(listProductRef, productData);

      showToast(`Adicionado ao carrinho!`, ToastAndroid.SHORT);
      setQuantity(1);
      setPrice("");
    } catch (error) {
      console.error("Erro ao adicionar produto:", error);
      showToast("Erro ao adicionar produto.", ToastAndroid.SHORT);
    }
  };

  const handlePrice = (value: string) => {
    value = value.replace(/\D/g, "");
    value = value.replace(/(\d)(\d{2})$/, "$1,$2");
    value = value.replace(/(?=(\d{3})+(\D))\B/g, ".");

    setPrice(value);
  };

  const incrementValue = () => setQuantity((prev) => prev + 1);

  const decrementValue = () => setQuantity((prev) => Math.max(1, prev - 1));

  return (
    <S.CardContainer>
        <S.TopSection>
          <S.ImageContainer>
            <S.ProductImage source={{ uri: product.imageUrl }} />
          </S.ImageContainer>
          <S.ProductText>{product.shortName}</S.ProductText>
        </S.TopSection>

        <S.InputAndCounterContainer>
          <S.CounterContainer>
            <S.CounterButton onPress={decrementValue}>
              <S.CounterButtonText>-</S.CounterButtonText>
            </S.CounterButton>
            <S.QuantityDisplay>
              <S.QuantityText>{quantity}</S.QuantityText>
            </S.QuantityDisplay>
            <S.CounterButton onPress={incrementValue}>
              <S.CounterButtonText>+</S.CounterButtonText>
            </S.CounterButton>
          </S.CounterContainer>

          <S.InputPrice
            placeholder="R$ 0,00"
            placeholderTextColor={Colors.grey3}
            value={price}
            onChangeText={handlePrice}
          />
        </S.InputAndCounterContainer>

        <S.ActionButtonsContainer>
          <S.AddButton onPress={handleAddToCart} activeOpacity={0.7}>
            <Icon name="plus" size={24} color={Colors.white} />
          </S.AddButton>

          <S.EditButton onPress={() => router.push(`/edit-product/${product.id}`)} activeOpacity={0.7}>
            <Icon name="pencil" size={20} color={Colors.white} />
          </S.EditButton>
        </S.ActionButtonsContainer>
      </S.CardContainer>
  );
};

export default ProductActionCard;
