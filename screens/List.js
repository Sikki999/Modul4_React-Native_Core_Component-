import React, { useState } from 'react';
import {
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
  Modal,
  StyleSheet,
} from "react-native";
import Button from "../components/Button";
import Separator from "../components/Separator";

const datas = [
  {
    id: 1,
    title: "Mahasiswa Baru Telkom University Surabaya 2025 Siap Ukir Prestasi",
    image: "https://cdn-1.timesmedia.co.id/images/2025/09/16/Telkom-University.jpg",
  },
  {
    id: 2,
    title: "Tel-U Makassar Gelar Sosialisasi Makassar Techno Park",
    image: "https://imagedelivery.net/H6_s_Eb_ylTWnSEV3HlmYQ/2c44fdcc-fbe2-41c5-ac3c-e31f014ffb00/public",
  },
  {
    id: 3,
    title: "Telkom | Telkom Luncurkan AI Center of Excellence untuk Percepat Adopsi AI di Indonesia",
    image: "https://www.telkom.co.id/minio/show/data/image_upload/news/1756567750763_original_Foto%201%20-%202025-08-30T222138.620.webp",
  },
  {
    id: 4,
    title: "Sambut Usia 58 Tahun, Telkom Kembali Gelar Digiland 2023",
    image: "https://blue.kumparan.com/image/upload/fl_progressive,fl_lossy,c_fill,f_auto,q_auto:best,w_640/v1634025439/01h4n93xty0zdj7xta0db15vqr.jpg",
  },
];

const List = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handlePress = (item) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  const renderItem = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.view}
        onPress={() => handlePress(item)}
      >
        <View>
          <Image source={{ uri: item.image }} style={styles.image} />
          <Text style={styles.text}>{item.title}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={datas}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
      />

      {/* Modal untuk menampilkan detail item */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Artikel Dipilih</Text>
            {selectedItem && (
              <>
                <Image 
                  source={{ uri: selectedItem.image }} 
                  style={styles.modalImage}
                />
                <Separator height={10} />
                <Text style={styles.modalText}>{selectedItem.title}</Text>
              </>
            )}
            <Separator height={20} />
            <Button text="Close" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  view: {
    padding: 15,
    borderBottomColor: "#dddddd",
    borderBottomWidth: 1,
  },
  image: {
    height: 200,
    width: "100%",
    borderRadius: 10,
  },
  text: {
    fontSize: 16,
    paddingTop: 10,
    fontWeight: "bold",
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 25,
    width: "85%",
    maxHeight: "80%",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#AA0002",
    marginBottom: 15,
    textAlign: "center",
  },
  modalText: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    lineHeight: 22,
  },
  modalImage: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    resizeMode: "cover",
  },
});

export default List;