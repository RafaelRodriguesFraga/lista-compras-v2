import React, { useState } from "react";
import { useRouter } from "expo-router";
import * as S from "./styles";
import { View, Alert, ToastAndroid } from "react-native";

import { getApp } from "@react-native-firebase/app";
import firestore, {
  getFirestore,
  collection,
  doc,
  setDoc,
  serverTimestamp,
} from "@react-native-firebase/firestore";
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
  categoryId: string;
}
type CardProps = { product: Product };

const ProductActionCard = ({ product }: CardProps) => {
  const router = useRouter();
  const { activeListId } = useActiveList();

  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState("R$ 0,00");

  const handleAddToCart = async () => {
    if (
      !price ||
      parseFloat(price.replace("R$", "").replace(".", "").replace(",", ".")) <=
        0
    ) {
      return Alert.alert("Atenção", "Por favor, informe um preço válido.");
    }
    if (!activeListId) {
      return Alert.alert(
        "Nenhuma Lista Ativa",
        "Por favor, selecione uma lista de compras primeiro.",
      );
    }

    try {
      const productDocumentId = makeRandomId(20);
      const user = auth().currentUser;
      const priceNumber = convertToNumber(price);

      const productData = {
        id: productDocumentId,
        listId: activeListId,
        userId: user ? user.uid : null,
        name: product.shortName,
        productPrice: priceNumber,
        quantity: quantity,
        total: priceNumber * quantity,
        categoryId: product.categoryId,
        categoryName: product.categoryName,
        imageUrl: product.imageUrl,
        createdAt: serverTimestamp(),
      };

      const listProductRef = doc(
        db,
        "lists",
        activeListId,
        "products",
        productDocumentId,
      );

      await setDoc(listProductRef, productData);

      showToast(`Adicionado ao carrinho!`, ToastAndroid.SHORT);
      setQuantity(1);
      setPrice("");
    } catch (error) {
      console.error("Erro ao adicionar produto:", error);
      showToast("Erro ao adicionar produto.", ToastAndroid.SHORT);
    }
  };

  const incrementValue = () => setQuantity((prev) => prev + 1);

  const decrementValue = () => setQuantity((prev) => Math.max(1, prev - 1));

  const formatCurrency = (value: string) => {
    // tira tudo que não for número
    let v = value.replace(/\D/g, "");

    // garante pelo menos 3 dígitos pra conseguir separar reais/centavos
    v = (parseInt(v, 10) || 0).toString();

    // se tiver menos de 3 dígitos, preenche com zeros
    v = v.padStart(3, "0");

    // coloca a vírgula antes dos 2 últimos dígitos (centavos)
    v = v.replace(/(\d+)(\d{2})$/, "$1,$2");

    // coloca pontos de milhar
    v = v.replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1.");

    return "R$ " + v;
  };

  const handlePrice = (value: string) => {
    setPrice(formatCurrency(value));
  };

  function convertToNumber(valueString: string): number {
    const cleanValue = valueString.replace(/[^\d,]/g, "").replace(",", ".");
    const numberValue = parseFloat(cleanValue);
    return numberValue;
  }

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
          keyboardType="numeric"
        />
      </S.InputAndCounterContainer>

      <S.ActionButtonsContainer>
        <S.AddButton onPress={handleAddToCart} activeOpacity={0.7}>
          <Icon name="plus" size={24} color={Colors.white} />
        </S.AddButton>

        <S.EditButton
          onPress={() => router.push(`/edit-product/${product.id}`)}
          activeOpacity={0.7}
        >
          <Icon name="pencil" size={20} color={Colors.white} />
        </S.EditButton>
      </S.ActionButtonsContainer>
    </S.CardContainer>
  );
};

export default ProductActionCard;
