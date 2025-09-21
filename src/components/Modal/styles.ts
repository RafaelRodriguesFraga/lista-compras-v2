import { Colors } from "../../shared/colors";
import Icon from "@expo/vector-icons/FontAwesome";
import styled from "styled-components/native";

export const ModalContainer = styled.Modal``;

export const ModalBlackArea = styled.View`
  flex: 1;
  background-color: ${Colors.blackOpacity50p};
  justify-content: center;
`;

export const ModalHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  background-color: ${Colors.white};
  margin-left: 30px;
  margin-right: 30px;
  align-items: center;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  border-bottom-width: 1px;
  border-bottom-color: ${Colors.grey2};
`;

export const ModalTitle = styled.Text`
  color: ${Colors.black};
  font-size: 20px;
  font-weight: bold;
  padding: 20px;
  justify-content: center;
  align-items: center;
`;

export const CloseIcon = styled(Icon)`
  margin-right: 17px;
`;

export const ModalBody = styled.View`
  background-color: ${Colors.white};
  margin-left: 30px;
  margin-right: 30px;
  border-bottom-left-radius: 10px;
  border-bottom-right-radius: 10px;
`;

export const ChildrenContainer = styled.View`
  margin: 20px;
`;

export const DismissButton = styled.TouchableOpacity``;

export const ModalFooter = styled.View`
  background-color: ${Colors.white};
  margin-left: 30px;
  margin-right: 30px;
`;

export const ModalFooterButton = styled.TouchableOpacity`
  background-color: ${Colors.black};
`;
