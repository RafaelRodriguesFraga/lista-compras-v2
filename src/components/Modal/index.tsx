import * as S from "./styles";

import React, { ReactNode } from "react";

type ModalProps = {
  visible: boolean;
  headerTitle: string;
  children: ReactNode;
  showModal: (showModal: boolean) => void;
};

const Modal = ({ visible, headerTitle, children, showModal }: ModalProps) => {
  const handleDismissModal = () => {
    showModal(false);
  };

  return (
    <S.ModalContainer transparent visible={visible} animationType="fade">
      <S.ModalBlackArea>
        <S.ModalHeader>
          <S.ModalTitle>{headerTitle}</S.ModalTitle>
          <S.DismissButton onPress={handleDismissModal}>
            <S.CloseIcon name="times" size={20} color="#000" />
          </S.DismissButton>
        </S.ModalHeader>
    
        <S.ModalBody>
          <S.ChildrenContainer>{children}</S.ChildrenContainer>
        </S.ModalBody>
      </S.ModalBlackArea>
    </S.ModalContainer>
  );
};

export default Modal;
