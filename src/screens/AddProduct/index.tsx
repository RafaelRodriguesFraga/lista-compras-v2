import React, { useEffect, useState } from "react";
import { ActivityIndicator, Modal, Platform, ToastAndroid } from "react-native";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { getApp } from "@react-native-firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
  orderBy,
  query,
  FirebaseFirestoreTypes,
} from "@react-native-firebase/firestore";

import * as S from "./styles";
import { showToast, toTitleCase } from "../../shared/functions";
import Button from "../../components/Button";
import { Colors } from "../../shared/colors";
import Label from "../../components/Label";
import InputText from "../../components/InputText";
import BarcodeScanner from "../../components/BarcodeScanner";
import Select from "../../components/Select";
import axios from "axios";

const app = getApp();
const db = getFirestore(app);

type CategoryProps = {
  id: string;
  name: string;
};

const AddProductScreen = () => {
  const router = useRouter();

  const [productFullName, setProductFullName] = useState("");
  const [productShortName, setProductShortName] = useState("");
  const [categories, setCategories] = useState<CategoryProps[]>([]);
  const [categoryId, setCategoryId] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const [loading, setLoading] = useState(false);
  const [isFetchingProduct, setIsFetchingProduct] = useState(false);

  const [isScannerVisible, setScannerVisible] = useState(false);

  useEffect(() => {
    fecthCategories();
  }, []);

  const fecthCategories = () => {
    const categoriesCollectionRef = collection(db, "categories");

    const orderedCategories = query(
      categoriesCollectionRef,
      orderBy("name", "asc")
    );

    const unsubscribe = onSnapshot(orderedCategories, (querySnapshot) => {
      if (!querySnapshot) {
        return;
      }

      const data = querySnapshot.docs.map(
        (doc: FirebaseFirestoreTypes.QueryDocumentSnapshot) => ({
          id: doc.id,
          ...doc.data(),
        })
      ) as CategoryProps[];
      setCategories(data);
    });
    return () => unsubscribe();
  };

  // Placeholder para sua lógica de scanner
  const handleScanSuccess = (scannedData: { type: string; data: string }) => {
    setScannerVisible(false);
    fetchProductFromCosmos(scannedData.data.trim());
  };

  const handleScanBarcode = () => {
    setScannerVisible(true);
  };

  const fetchProductFromCosmos = async (gtin: string) => {
    setIsFetchingProduct(true);
    setProductFullName("");
    try {
      const response = await axios.get(
        `https://api.cosmos.bluesoft.com.br/gtins/${gtin}`,
        {
          headers: {
            "X-Cosmos-Token": "vOxGEdsX0KGp5WJDmLwxgw",
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.data;
      console.log(data);
      setProductFullName(data.description);
      setImageUrl(data.thumbnail);

      const productNameSuggestion = data.description
        .split(" ")
        .slice(0, 3)
        .join(" ");

      const formattedSuggestion = toTitleCase(productNameSuggestion);

      setProductShortName(formattedSuggestion);
    } catch (error: any) {
      setProductFullName(gtin);

      if (axios.isAxiosError(error) && error.response?.status === 404) {
        showToast(
          "Produto não encontrado na base de dados.",
          ToastAndroid.SHORT
        );
      } else {
        showToast("Erro ao buscar dados do produto.", ToastAndroid.SHORT);
        console.error(error);
      }
    } finally {
      setIsFetchingProduct(false);
    }
  };

  const handleSubmit = async () => {
    console.log(`Product Name: ${productFullName} | Category: ${categoryId}`);

    if (!productFullName.trim() || !categoryId) {
      showToast("Nome e categoria são obrigatórios.", ToastAndroid.SHORT);
      return;
    }
    setLoading(true);
    try {
      const productsCollectionRef = collection(db, "products");
      const selectedCategory = categories.find((cat) => cat.id === categoryId);
      const categoryName = selectedCategory ? selectedCategory.name : "";

      await addDoc(productsCollectionRef, {
        name: productFullName.trim(),
        shortName: productShortName.trim(),
        categoryId,
        categoryName,
        imageUrl:
          imageUrl ||
          "https://thumbs.dreamstime.com/b/no-image-vector-symbol-missing-available-icon-gallery-moment-placeholder-246411909.jpg",
        createdAt: serverTimestamp(),
      });

      showToast("Produto cadastrado com sucesso!", ToastAndroid.SHORT);

      setProductFullName("");
      setProductShortName("");
      setCategoryId("");
      setImageUrl("");
    } catch (error) {
      console.error("Erro ao salvar produto: ", error);
      showToast("Erro ao salvar o produto.", ToastAndroid.SHORT);
    } finally {
      setLoading(false);
    }
  };

  const categoryOptions = categories.map((category) => ({
    label: category.name,
    value: category.id,
  }));

  return (
    <>
      <Modal
        visible={isScannerVisible}
        animationType="slide"
        onRequestClose={() => setScannerVisible(false)}
      >
        <BarcodeScanner
          onClose={() => setScannerVisible(false)}
          onScanSuccess={handleScanSuccess}
        />
      </Modal>

      <S.ScreenContainer>
        <S.ScanSection>
          <Label text="Comece por aqui" />
          <S.ScanButton onPress={handleScanBarcode}>
            <Icon name="barcode-scan" size={28} color={Colors.white} />
            <S.ScanButtonText>Escanear Produto</S.ScanButtonText>
          </S.ScanButton>
        </S.ScanSection>

        <S.Divider />

        <S.FormSection>
          <Label text="Nome do produto" />
          <InputText
            placeholder="Nome do produto"
            placeholderTextColor={Colors.grey3}
            keyboardType="default"
            value={productFullName}
            onChangeText={setProductFullName}
            readOnly
          />
        </S.FormSection>

        <S.FormSection>
          <Label text="Nome Resumido (sugestão)" />
          <InputText
            placeholder="Ex: Coca-Cola (lata)"
            placeholderTextColor={Colors.grey3}
            value={productShortName}
            onChangeText={setProductShortName}
          />
        </S.FormSection>

        <S.FormSection>
          <Label text="Categoria" />
          <Select
            options={categoryOptions}
            value={categoryId}
            onValueChange={setCategoryId}
          />
        </S.FormSection>

        {isFetchingProduct ? (
          <S.ImageContainer>
            <ActivityIndicator size="large" color={Colors.green1} />
          </S.ImageContainer>
        ) : imageUrl ? (
          <S.ImageContainer>
            <S.ProductImage source={{ uri: imageUrl }} />
          </S.ImageContainer>
        ) : null}

        <Button
          buttonText={
            loading ? (
              <ActivityIndicator size="small" color={Colors.white} />
            ) : (
              "Cadastrar"
            )
          }
          onPress={handleSubmit}
        />
      </S.ScreenContainer>
    </>
  );
};

export default AddProductScreen;
