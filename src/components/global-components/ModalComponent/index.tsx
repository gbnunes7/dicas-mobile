import {
  Keyboard,
  Modal,
  StyleSheet,
  TouchableWithoutFeedback,
  View
} from "react-native";

type ModalComponentProps = {
  modalVisible: boolean;
  setModalVisible: (visible: boolean) => void;
  children: React.ReactNode;
};

const ModalComponent: React.FC<ModalComponentProps> = ({
  modalVisible,
  setModalVisible,
  children,
}) => {
  return (

    <View style={styles.container}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(!modalVisible)}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.modalView}>{children}</View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

export default ModalComponent;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    padding: 20,
  },
  modalView: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    padding: 40,
    borderTopRightRadius: 20,
    height: "80%",
    paddingTop: 64,
    flex: 1,
    textAlign: "center",
    gap: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});
