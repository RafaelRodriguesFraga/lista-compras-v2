import React, { useState, useEffect, useMemo } from "react";
import {
  FlatList,
  ActivityIndicator,
  Alert,
  View,
  ToastAndroid,
} from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { getApp } from "@react-native-firebase/app";
import firestore, {
  getFirestore,
  collection,
  onSnapshot,
  query,
  where,
  addDoc,
  serverTimestamp,
  deleteDoc,
  doc,
  FirebaseFirestoreTypes,
} from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";

import * as S from "./styles";
import { Colors } from "../../shared/colors";
import InputText from "../../components/InputText";
import Modal from "../../components/Modal";
import Button from "../../components/Button";
import { showToast } from "../../shared/functions";
import { useActiveList } from "../../contexts/ActiveListContext";
import Label from "../../components/Label";

const app = getApp();
const db = getFirestore(app);

interface ShoppingList {
  id: string;
  name: string;
}

const ListsScreen = () => {
  const router = useRouter();
  const { activeListId, setActiveListId } = useActiveList();

  const [loading, setLoading] = useState(true);
  const [shoppingLists, setShoppingLists] = useState<ShoppingList[]>([]);
  const [searchText, setSearchText] = useState("");

  // State para o modal de adicionar lista
  const [modalVisible, setModalVisible] = useState(false);
  const [newListName, setNewListName] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [newListBudget, setNewListBudget] = useState("");

  // Busca as listas do usuário logado
  useEffect(() => {
    const user = auth().currentUser;
    if (!user) return;

    const listsQuery = query(
      collection(db, "lists"),
      where("userId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(listsQuery, (snapshot) => {
      const data = snapshot.docs.map(
        (doc: FirebaseFirestoreTypes.QueryDocumentSnapshot) => ({
          id: doc.id,
          ...doc.data(),
        })
      ) as ShoppingList[];
      setShoppingLists(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleAddList = async () => {
    if (!newListName.trim()) {
      return showToast("Insira um nome para a lista", ToastAndroid.SHORT);
    }

    setIsSaving(true);
    const user = auth().currentUser;
    try {
      const listsCollectionRef = collection(db, "lists");
      const budgetValue = parseFloat(newListBudget.replace(",", ".")) || null;
      const newList = await addDoc(listsCollectionRef, {
        name: newListName.trim(),
        userId: user!.uid,
        createdAt: serverTimestamp(),
        budget: budgetValue,
      });

      setActiveListId(newList.id);
      showToast("Lista criada com sucesso!", ToastAndroid.SHORT);
      setModalVisible(false);
      setNewListName("");
    } catch (error) {
      console.error(error);
      showToast("Erro ao criar a lista.", ToastAndroid.SHORT);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteList = (list: ShoppingList) => {
    Alert.alert(
      "Excluir Lista",
      `Tem certeza que deseja excluir a lista "${list.name}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteDoc(doc(db, "lists", list.id));
              if (activeListId === list.id) {
                setActiveListId(null); // Se a lista ativa for excluída, limpa o ID
              }
              showToast("Lista excluída com sucesso.", ToastAndroid.SHORT);
            } catch (error) {
              console.error(error);
              showToast("Erro ao excluir a lista.", ToastAndroid.SHORT);
            }
          },
        },
      ]
    );
  };

  const filteredLists = useMemo(() => {
    if (!searchText) return shoppingLists;
    return shoppingLists.filter((list) =>
      list.name.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [shoppingLists, searchText]);

  const renderListItem = ({ item }: { item: ShoppingList }) => {
    const isActive = item.id === activeListId;

    return (
      <S.ListCard isActive={isActive}>
        <S.NameContainer onPress={() => setActiveListId(item.id)}>
          <S.ListName>{item.name}</S.ListName>
          {isActive && (
            <S.ActiveBadge>
              <S.ActiveBadgeText>ATIVA</S.ActiveBadgeText>
            </S.ActiveBadge>
          )}
        </S.NameContainer>

        <S.ActionButtons>
          <S.IconButton onPress={() => handleDeleteList(item)}>
            <Icon name="trash-can-outline" size={24} color={Colors.red1} />
          </S.IconButton>
        </S.ActionButtons>
      </S.ListCard>
    );
  };

  return (
    <S.ScreenContainer>
      <Modal
        visible={modalVisible}
        showModal={setModalVisible}
        headerTitle="Criar Nova Lista"
      >
        <View>
          <InputText
            placeholder="Ex: Compras da Semana"
            value={newListName}
            onChangeText={setNewListName}
          />
          <View style={{ height: 20 }} />

          <Label text="Orçamento (Opcional)" />
          <InputText
            placeholder="Ex: 300,50"
            value={newListBudget}
            onChangeText={setNewListBudget}
            keyboardType="decimal-pad"
          />

          <View style={{ height: 20 }} />

          <Button
            buttonText={
              isSaving ? <ActivityIndicator color={Colors.white} /> : "Salvar"
            }
            onPress={handleAddList}
          />
        </View>
      </Modal>

      <S.SearchContainer>
        <S.SearchIcon name="magnify" />
        <S.SearchText
          placeholder="Pesquisar"
          placeholderTextColor={Colors.grey3}
          value={searchText}
          onChangeText={setSearchText}
        />
      </S.SearchContainer>

      {loading ? (
        <ActivityIndicator
          style={{ flex: 1 }}
          size="large"
          color={Colors.green1}
        />
      ) : (
        <FlatList
          data={filteredLists}
          renderItem={renderListItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 100, marginTop: 16 }}
          ListEmptyComponent={
            <S.EmptyListContainer>
              <Icon
                name="format-list-bulleted-square"
                size={60}
                color={Colors.grey2}
              />
              <S.EmptyListText>
                Nenhuma lista encontrada. Crie sua primeira lista de compras no
                botão '+'!
              </S.EmptyListText>
            </S.EmptyListContainer>
          }
        />
      )}

      <S.Fab onPress={() => setModalVisible(true)}>
        <Icon name="plus" size={30} color={Colors.white} />
      </S.Fab>
    </S.ScreenContainer>
  );
};

export default ListsScreen;
