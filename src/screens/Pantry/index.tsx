import {
  View,
  Text,
  SectionList,
  TouchableOpacity,
  ToastAndroid,
  Alert,
} from "react-native";
import React, { useEffect, useState } from "react";
import * as S from "./styles";
import { Colors } from "../../shared/colors";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import auth from "@react-native-firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  FirebaseFirestoreTypes,
  getFirestore,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
} from "@react-native-firebase/firestore";
import { getApp } from "@react-native-firebase/app";
import { showToast } from "../../shared/functions";

type PantryItem = {
  id: string;
  name: string;
  imageUrl: string;
  categoryId: string;
  categoryName: string;
  availableQuantity: number;
  inUseQuantity: number;
};

type PantrySection = {
  title: string;
  data: PantryItem[];
};

const PantryScreen = () => {
  const app = getApp();
  const db = getFirestore(app);
  const user = auth().currentUser;
  const [pantryItems, setPantryItems] = useState<PantryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const sections = Object.values(
    pantryItems.reduce(
      (acc, item) => {
        if (!acc[item.categoryName]) {
          acc[item.categoryName] = {
            title: item.categoryName,
            data: [],
          };
        }

        acc[item.categoryName].data.push(item);

        return acc;
      },
      {} as Record<string, { title: string; data: PantryItem[] }>,
    ),
  );

  const renderPantryItem = ({ item }: { item: PantryItem }) => (
    <S.ProductItemContainer>
      <S.ProductImage source={{ uri: item.imageUrl }} />

      <S.ProductInfo>
        {/* linha 1: nome + ações */}
        <S.RowTop>
          <S.ProductName numberOfLines={2} ellipsizeMode="tail">
            {item.name}
          </S.ProductName>

          <S.ControlsGroup>
            <S.IconButton onPress={() => handleDecrease(item)}>
              <Icon
                name="minus-circle-outline"
                size={30}
                color={Colors.grey4}
              />
            </S.IconButton>

            <S.QuantityText>{item.availableQuantity}</S.QuantityText>

            <S.IconButton onPress={() => handleIncrease(item)}>
              <Icon
                name="plus-circle-outline"
                size={30}
                color={Colors.green1}
              />
            </S.IconButton>

            <S.IconButton onPress={() => handleRemove(item)}>
              <Icon
                name="trash-can-outline"
                size={30}
                color={Colors.red1}
                style={{ marginLeft: 8 }}
              />
            </S.IconButton>
          </S.ControlsGroup>
        </S.RowTop>

        {/* linha 2: detalhe */}
        <S.ProductDetails>{item.availableQuantity} unidade(s)</S.ProductDetails>
        <S.ProductDetails>{item.inUseQuantity} em uso</S.ProductDetails>
      </S.ProductInfo>
    </S.ProductItemContainer>
  );

  const renderSectionHeader = ({ section }: { section: PantrySection }) => (
    <S.CategoryHeader>
      <S.CategoryTitle>{section.title}</S.CategoryTitle>
    </S.CategoryHeader>
  );

  const totalUnits = pantryItems.reduce(
    (sum, item) => sum + item.availableQuantity,
    0,
  );

  const totalAvailableUnits = pantryItems.reduce(
    (sum, item) => sum + item.availableQuantity,
    0,
  );

  const fetchPantryItems = async () => {
    const user = auth().currentUser;

    if (!user) {
      setPantryItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const pantryQuery = query(collection(db, "pantry", user.uid, "items"));

    const unsubscribe = onSnapshot(pantryQuery, (snapshot) => {
      const data = snapshot.docs.map(
        (doc: FirebaseFirestoreTypes.DocumentSnapshot) => ({
          id: doc.id,
          ...doc.data(),
        }),
      ) as PantryItem[];

      setPantryItems(data);
      setLoading(false);
    });

    return () => unsubscribe();
  };

  const handleIncrease = async (item: PantryItem) => {
    const itemRef = doc(db, "pantry", user!.uid, "items", item.id);

    await updateDoc(itemRef, {
      availableQuantity: item.availableQuantity + 1,
      updatedAt: serverTimestamp(),
    });
  };

  const handleDecrease = async (item: PantryItem) => {
    if (item.availableQuantity <= 0) {
      return;
    }

    const itemRef = doc(db, "pantry", user!.uid, "items", item.id);

    await updateDoc(itemRef, {
      availableQuantity: item.availableQuantity - 1,
      inUseQuantity: item.inUseQuantity + 1,
      updatedAt: serverTimestamp(),
    });
  };

  const handleResetInUse = async (item: PantryItem) => {
    const itemRef = doc(db, "pantry", user!.uid, "items", item.id);

    await updateDoc(itemRef, {
      inUseQuantity: 0,
      updatedAt: serverTimestamp(),
    });
  };

  const handleRemove = (item: PantryItem) => {
    Alert.alert("Ações do item", item.name, [
      {
        text: "Zerar uso",
        onPress: async () => {
          const ref = doc(db, "pantry", user!.uid, "items", item.id);

          handleResetInUse(item);

          showToast("Uso zerado.", ToastAndroid.SHORT);
        },
      },
      {
        text: "Remover item",
        style: "destructive",
        onPress: () => confirmDelete(item),
      },
      {
        text: "Cancelar",
        style: "cancel",
      },
    ]);
  };

  const confirmDelete = (item: PantryItem) => {
    Alert.alert(
      "Remover item",
      `Tem certeza que deseja remover "${item.name}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Remover",
          style: "destructive",
          onPress: async () => {
            const ref = doc(db, "pantry", user!.uid, "items", item.id);

            await deleteDoc(ref);

            showToast("Item removido da despensa.", ToastAndroid.SHORT);
          },
        },
      ],
    );
  };

  useEffect(() => {
    fetchPantryItems();
  }, []);

  return (
    <S.Container>
      <S.SummaryContainer>
        <S.SummaryRow>
          <S.SummaryLabel>Produtos</S.SummaryLabel>

          <S.SummaryValue>{pantryItems.length}</S.SummaryValue>
        </S.SummaryRow>

        <S.SummaryRow style={{ marginTop: 8 }}>
          <S.SummaryLabel>Unidades</S.SummaryLabel>

          <S.TotalValue>{totalUnits}</S.TotalValue>
        </S.SummaryRow>
      </S.SummaryContainer>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={renderPantryItem}
        renderSectionHeader={renderSectionHeader}
        stickySectionHeadersEnabled
        ListEmptyComponent={
          <S.EmptyListContainer>
            <Icon name="archive-off" size={60} color={Colors.grey2} />

            <S.EmptyListText>Sua despensa está vazia.</S.EmptyListText>
          </S.EmptyListContainer>
        }
      />
    </S.Container>
  );
};

export default PantryScreen;
