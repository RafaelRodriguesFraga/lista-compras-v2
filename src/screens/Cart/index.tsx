import React, { useState, useEffect } from "react";
import {
  FlatList,
  ActivityIndicator,
  Alert,
  View,
  ToastAndroid,
} from "react-native";
import { useRouter } from "expo-router";
import auth from "@react-native-firebase/auth";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { getApp } from "@react-native-firebase/app";
import firestore, {
  getFirestore,
  collection,
  onSnapshot,
  query,
  doc,
  deleteDoc,
  where,
  FirebaseFirestoreTypes,
  updateDoc,
  getDoc,
  serverTimestamp,
  setDoc, // Importe o 'where'
} from "@react-native-firebase/firestore";

import * as S from "./styles";
import { Colors } from "../../shared/colors";
import { useActiveList } from "../../contexts/ActiveListContext";
import { normalizeName, showToast } from "../../shared/functions";
import Modal from "../../components/Modal";
import Label from "../../components/Label";
import InputText from "../../components/InputText";
import Button from "../../components/Button";

const app = getApp();
const db = getFirestore(app);

interface ProductInCart {
  id: string;
  name: string;
  imageUrl: string;
  quantity: number;
  productPrice: number;
  total: number;
  categoryId: string;
  categoryName: string;
  availableQuantity?: number;
  inUseQuantity?: number;
}

interface ActiveListData {
  id: string;
  name: string;
  budget?: number; // Orçamento é opcional
}

const CartScreen = () => {
  const { activeListId } = useActiveList();

  const [loading, setLoading] = useState(true);
  const [productsInCart, setProductsInCart] = useState<ProductInCart[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);

  const [editingItem, setEditingItem] = useState<ProductInCart | null>(null);
  const [newQuantity, setNewQuantity] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [activeList, setActiveList] = useState<ActiveListData | null>(null);

  useEffect(() => {
    if (editingItem) {
      setNewQuantity(String(editingItem.quantity));
      setNewPrice(editingItem.productPrice.toFixed(2).replace(".", ","));
    }
  }, [editingItem]);

  const handleUpdateItem = async () => {
    if (!editingItem || !activeListId) {
      return;
    }

    const quantityNumber = parseInt(newQuantity, 10);
    const priceNumber = parseFloat(newPrice.replace(",", "."));

    if (
      isNaN(quantityNumber) ||
      quantityNumber <= 0 ||
      isNaN(priceNumber) ||
      priceNumber < 0
    ) {
      return Alert.alert(
        "Atenção",
        "Quantidade e preço devem ser valores válidos.",
      );
    }

    setIsUpdating(true);
    try {
      const productRef = doc(
        db,
        "lists",
        activeListId,
        "products",
        editingItem.id,
      );

      await updateDoc(productRef, {
        quantity: quantityNumber,
        productPrice: priceNumber,
        total: quantityNumber * priceNumber,
      });

      showToast("Item atualizado com sucesso!", ToastAndroid.SHORT);
      setEditingItem(null);
    } catch (error) {
      console.error("Erro ao atualizar item: ", error);
      showToast("Erro ao atualizar o item.", ToastAndroid.SHORT);
    } finally {
      setIsUpdating(false);
    }
  };

  useEffect(() => {
    if (!activeListId) {
      setProductsInCart([]);
      setTotalPrice(0);
      setActiveList(null);
      setLoading(false);
      return;
    }

    setLoading(true);

    // 1. Escuta as mudanças nos DADOS DA LISTA (como o nome ou orçamento)
    const listRef = doc(db, "lists", activeListId);
    const unsubList = onSnapshot(listRef, (docSnap) => {
      if (docSnap.exists()) {
        setActiveList({ id: docSnap.id, ...docSnap.data() } as ActiveListData);
      } else {
        setActiveList(null);
      }
    });

    // 2. Escuta as mudanças nos PRODUTOS DENTRO DA LISTA
    const productsQuery = query(
      collection(db, "lists", activeListId, "products"),
    );
    const unsubProducts = onSnapshot(productsQuery, (snapshot) => {
      if (!snapshot) return;

      const data = snapshot.docs.map(
        (doc: FirebaseFirestoreTypes.DocumentSnapshot) => ({
          id: doc.id,
          ...doc.data(),
        }),
      ) as ProductInCart[];
      const total = data.reduce((sum, item) => sum + (item.total || 0), 0);

      setProductsInCart(data);
      setTotalPrice(total);
      setLoading(false);
    });

    // Função de limpeza: para os dois listeners quando a tela é desmontada
    return () => {
      unsubList();
      unsubProducts();
    };
  }, [activeListId]); // Roda sempre que a lista ativa mudar

  // ... (suas funções de handleDelete, handleUpdate, formatCurrency, etc.)

  // --- LÓGICA DA BARRA DE ORÇAMENTO ---
  // Calculamos as variáveis aqui, antes do return
  let budgetProgress = 0;
  let budgetBarColor: string = Colors.green1;
  let budgetRemaining = 0;

  if (activeList?.budget) {
    const budget = activeList.budget;
    budgetProgress = (totalPrice / budget) * 100;
    budgetRemaining = budget - totalPrice;

    if (budgetProgress >= 80) {
      budgetBarColor = Colors.red1;
    } else if (budgetProgress >= 50) {
      budgetBarColor = Colors.yellow1;
    }
  }

  const handleDelete = (product: ProductInCart) => {
    Alert.alert(
      "Excluir Item",
      `Deseja remover "${product.name}" do carrinho?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              const productRef = doc(
                db,
                "lists",
                activeListId!,
                "products",
                product.id,
              );
              await deleteDoc(productRef);
              showToast("Item removido.", ToastAndroid.SHORT);
            } catch (error) {
              console.error("Erro ao remover item: ", error);
              showToast("Erro ao remover o item.", ToastAndroid.SHORT);
            }
          },
        },
      ],
    );
  };

  const formatCurrency = (value: number) => {
    return `R$ ${value.toFixed(2).replace(".", ",")}`;
  };

  const renderProductItem = ({ item }: { item: ProductInCart }) => (
    <S.ProductItemContainer>
      <S.ProductImage source={{ uri: item.imageUrl }} />
      <S.ProductInfo>
        <S.ProductName>{item.name}</S.ProductName>
        <S.ProductDetails>
          {`${item.quantity} x ${formatCurrency(
            item.productPrice,
          )} = ${formatCurrency(item.total)}`}
        </S.ProductDetails>
      </S.ProductInfo>
      <S.ActionButtons>
        <S.IconButton onPress={() => setEditingItem(item)}>
          <Icon name="pencil" size={22} color={Colors.grey4} />
        </S.IconButton>
        <S.IconButton onPress={() => handleDelete(item)}>
          <Icon name="trash-can-outline" size={22} color={Colors.red1} />
        </S.IconButton>
      </S.ActionButtons>
    </S.ProductItemContainer>
  );

  const handleAddToPantry = async () => {
    const user = auth().currentUser;

    if (!user) {
      showToast("Usuário não autenticado.", ToastAndroid.SHORT);
      return;
    }

    if (!productsInCart.length) {
      showToast(
        "Não há produtos no carrinho para adicionar à despensa.",
        ToastAndroid.SHORT,
      );
      return;
    }

    try {
      for (const item of productsInCart) {
        const items = {
          name: item.name,
          imageUrl: item.imageUrl,
          categoryId: item.categoryId,
          categoryName: item.categoryName,
          availableQuantity: item.quantity,
          inUseQuantity: item.inUseQuantity || 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };

        console.log("Itens a serem adicionados à despensa:", items);
        const pantryId = normalizeName(item.name);

        const pantryRef = doc(db, "pantry", user.uid, "items", pantryId);

        const pantrySnap = await getDoc(pantryRef);
        if (pantrySnap.exists()) {
          const currentQuantity = pantrySnap.data()!.quantity || 0;

          await updateDoc(pantryRef, {
            availableQuantity: currentQuantity + item.availableQuantity,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(pantryRef, {
            name: item.name,
            imageUrl: item.imageUrl,
            categoryId: item.categoryId,
            categoryName: item.categoryName,
            availableQuantity: item.quantity,
            inUseQuantity: item.inUseQuantity || 0,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      }
      showToast("Itens adicionados à despensa!", ToastAndroid.SHORT);
    } catch (error) {
      console.error("Erro ao adicionar à despensa: ", error);
      showToast("Erro ao adicionar à despensa.", ToastAndroid.SHORT);
    }
  };

  return (
    <S.ScreenContainer>
      <S.SummaryContainer>
        <S.SummaryRow>
          <S.SummaryLabel>Itens no carrinho</S.SummaryLabel>
          <S.SummaryValue>{productsInCart.length}</S.SummaryValue>
        </S.SummaryRow>
        <S.SummaryRow style={{ marginTop: 8 }}>
          <S.SummaryLabel>Total</S.SummaryLabel>
          <S.TotalValue>{formatCurrency(totalPrice)}</S.TotalValue>
        </S.SummaryRow>
        {activeList?.budget && (
          <S.BudgetContainer>
            <S.BudgetLabelRow>
              <S.BudgetLabel>Orçamento</S.BudgetLabel>
              <S.BudgetRemaining>
                {budgetRemaining >= 0
                  ? `Restam ${formatCurrency(
                      budgetRemaining,
                    )} (${budgetProgress.toFixed(1)}%)`
                  : `Excedeu ${formatCurrency(Math.abs(budgetRemaining))}`}
              </S.BudgetRemaining>
            </S.BudgetLabelRow>

            <S.ProgressBarBackground>
              <S.ProgressBarFill
                width={Math.min(budgetProgress, 100)}
                color={budgetBarColor}
              />
            </S.ProgressBarBackground>
          </S.BudgetContainer>
        )}
      </S.SummaryContainer>

      {loading ? (
        <ActivityIndicator
          style={{ flex: 1 }}
          size="large"
          color={Colors.green1}
        />
      ) : (
        <FlatList
          data={productsInCart}
          renderItem={renderProductItem}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={() => (
            <S.EmptyListContainer>
              <Icon name="cart-off" size={60} color={Colors.grey2} />
              <S.EmptyListText>
                {activeListId
                  ? "Seu carrinho está vazio. Adicione produtos na aba 'Produtos'!"
                  : "Nenhuma lista selecionada. Vá para a aba 'Listas' e selecione uma para começar."}
              </S.EmptyListText>
            </S.EmptyListContainer>
          )}
        />
      )}

      <View style={{ alignItems: "center", marginVertical: 15 }}>
        <Button
          buttonText="Adicionar à Despensa"
          onPress={handleAddToPantry}
          activeOpacity={0.7}
          style={{ width: "50%", backgroundColor: "#0E7490" }}
          textStyle={{ color: Colors.white, fontWeight: "bold", fontSize: 16 }}
        />
      </View>

      <Modal
        visible={!!editingItem}
        showModal={() => setEditingItem(null)} // Função para o botão 'x' do modal
        headerTitle={`Editar: ${editingItem?.name}`}
      >
        <View>
          <Label text="Nova Quantidade" />
          <InputText
            value={newQuantity}
            onChangeText={setNewQuantity}
            keyboardType="numeric"
          />
          <View style={{ height: 20 }} />
          <Label text="Novo Preço (Unitário)" />
          <InputText
            value={newPrice}
            onChangeText={setNewPrice}
            keyboardType="decimal-pad"
            placeholder="R$ 0,00"
          />
          <View style={{ height: 30 }} />
          <Button
            buttonText={
              isUpdating ? <ActivityIndicator color={Colors.white} /> : "Editar"
            }
            onPress={handleUpdateItem}
          />
        </View>
      </Modal>
    </S.ScreenContainer>
  );
};

export default CartScreen;
