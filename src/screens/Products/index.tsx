import React, { useState, useEffect, useMemo } from "react";
import { FlatList, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { getApp } from "@react-native-firebase/app";
import firestore, {
  getFirestore,
  collection,
  onSnapshot,
  query,
  orderBy,
  FirebaseFirestoreTypes,
} from "@react-native-firebase/firestore";

import * as S from "./styles";
import { Colors } from "../../shared/colors";
import ProductActionCard from "../../components/ProductActionCard";

const app = getApp();
const db = getFirestore(app);

interface Product {
  id: string;
  shortName: string;
  name: string;
  categoryName: string;
  imageUrl: string;
}
interface Category {
  id: string;
  name: string;
}

const ProductsScreen = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  // Busca produtos e categorias do Firestore em tempo real
  useEffect(() => {
    const productsQuery = query(
      collection(db, "products"),
      orderBy("shortName", "asc")
    );
    const categoriesQuery = query(
      collection(db, "categories"),
      orderBy("name", "asc")
    );

    const unsubProducts = onSnapshot(productsQuery, (snapshot) => {
      const data = snapshot.docs.map(
        (doc: FirebaseFirestoreTypes.DocumentSnapshot) => ({
          id: doc.id,
          ...doc.data(),
        })
      ) as Product[];
      setProducts(data);
      setLoading(false);
    });

    const unsubCategories = onSnapshot(categoriesQuery, (snapshot) => {
      const data = snapshot.docs.map(
        (doc: FirebaseFirestoreTypes.QueryDocumentSnapshot) => ({
          id: doc.id,
          ...doc.data(),
        })
      ) as Category[];
      setCategories([{ id: "all", name: "Todos" }, ...data]);
    });

    return () => {
      unsubProducts();
      unsubCategories();
    };
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "Todos" ||
        product.categoryName === selectedCategory;
      const matchesSearch = product.shortName
        .toLowerCase()
        .includes(searchText.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchText]);

  return (
    <S.ScreenContainer>
      <S.SearchContainer>
        <S.SearchIcon name="magnify" size={25} color={Colors.grey4} />
        <S.SearchInput
          placeholder="Pesquisar"
          placeholderTextColor={Colors.grey3}
          value={searchText}
          onChangeText={setSearchText}
        />
      </S.SearchContainer>

      <S.CategoryListContainer>
        <FlatList
          data={categories}
          renderItem={({ item }) => (
            <S.CategoryButton
              isActive={item.name === selectedCategory}
              onPress={() => setSelectedCategory(item.name)}
            >
              <S.CategoryText isActive={item.name === selectedCategory}>
                {item.name}
              </S.CategoryText>
            </S.CategoryButton>
          )}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </S.CategoryListContainer>

      {loading ? (
        <ActivityIndicator
          style={{ flex: 1 }}
          size="large"
          color={Colors.green1}
        />
      ) : (
        <S.ProductList
          data={filteredProducts}
          renderItem={({ item }: { item: Product }) => (
            <ProductActionCard product={item} />
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
          ListEmptyComponent={() => (
            <S.EmptyListContainer>
              <Icon name="magnify-close" size={60} color={Colors.grey2} />
              <S.EmptyListText>Nenhum produto encontrado</S.EmptyListText>
            </S.EmptyListContainer>
          )}
        />
      )}

      <S.Fab onPress={() => router.push("/add-product")}>
        <Icon name="plus" size={30} color={Colors.white} />
      </S.Fab>
    </S.ScreenContainer>
  );
};

export default ProductsScreen;
