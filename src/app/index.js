import { useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import KartuResep from '@/components/KartuResep';
import { WARNA } from '@/constants/warna';
import { DAFTAR_RESEP } from '@/data/resep';

export default function Beranda() {
  const [tersimpan, setTersimpan] = useState([]);
  const [kataKunci, setKataKunci] = useState('');

  const daftarKesulitan = [
    'Semua',
    ...new Set(DAFTAR_RESEP.map((resep) => resep.difficulty)),
  ];
  const [kesulitanAktif, setKesulitanAktif] = useState('Semua');

  function ubahTersimpan(id) {
    if (tersimpan.includes(id)) {
      setTersimpan(tersimpan.filter((idResep) => idResep !== id));
    } else {
      setTersimpan([...tersimpan, id]);
    }
  }

  const kata = kataKunci.trim().toLowerCase();
  const resepTampil = DAFTAR_RESEP.filter((resep) => {
    const cocokCari =
      resep.name.toLowerCase().includes(kata) ||
      resep.cuisine.toLowerCase().includes(kata);
    const cocokKesulitan =
      kesulitanAktif === 'Semua' || resep.difficulty === kesulitanAktif;

    return cocokCari && cocokKesulitan;
  });

  return (
    <View style={styles.layar}>
      <View style={styles.kepala}>
        <Text style={styles.sapaan}>Halo, mau masak apa hari ini? 🍳</Text>
        <Text style={styles.judul}>Temukan resep favoritmu</Text>

        <View style={styles.kotakCari}>
          <Ionicons name="search" size={20} color={WARNA.teksRedup} />
          <TextInput
            style={styles.inputCari}
            placeholder="Cari resep atau asal masakan..."
            placeholderTextColor={WARNA.teksRedup}
            value={kataKunci}
            onChangeText={setKataKunci}
          />
          {kataKunci !== '' && (
            <Pressable onPress={() => setKataKunci('')} hitSlop={8}>
              <Ionicons
                name="close-circle"
                size={20}
                color={WARNA.teksRedup}
              />
            </Pressable>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daftarKesulitan}
        >
          {daftarKesulitan.map((kesulitan) => {
            const aktif = kesulitan === kesulitanAktif;
            return (
              <Pressable
                key={kesulitan}
                onPress={() => setKesulitanAktif(kesulitan)}
                style={[
                  styles.tombolKesulitan,
                  aktif && styles.tombolKesulitanAktif,
                ]}
              >
                <Text
                  style={[
                    styles.teksKesulitan,
                    aktif && styles.teksKesulitanAktif,
                  ]}
                >
                  {kesulitan}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={styles.jumlah}>{resepTampil.length} resep ditemukan</Text>
      </View>

      <FlatList
        data={resepTampil}
        keyExtractor={(resep) => resep.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.barisKolom}
        contentContainerStyle={styles.isiDaftar}
        renderItem={({ item }) => (
          <KartuResep
            resep={item}
            tersimpan={tersimpan.includes(item.id)}
            onTekanSimpan={() => ubahTersimpan(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.kosong}>
            <Ionicons name="search-outline" size={56} color={WARNA.garis} />
            <Text style={styles.judulKosong}>Resep tidak ditemukan</Text>
            <Text style={styles.teksKosong}>
              Coba kata kunci lain, misalnya "pasta" atau "italian".
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  kepala: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 4,
    marginBottom: 16,
  },
  kotakCari: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WARNA.garis,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  inputCari: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: WARNA.teks,
  },
  daftarKesulitan: {
    gap: 8,
  },
  tombolKesulitan: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: WARNA.kartu,
    borderWidth: 1,
    borderColor: WARNA.garis,
  },
  tombolKesulitanAktif: {
    backgroundColor: WARNA.utama,
    borderColor: WARNA.utama,
  },
  teksKesulitan: {
    fontSize: 13,
    color: WARNA.teks,
  },
  teksKesulitanAktif: {
    color: WARNA.kartu,
    fontWeight: 'bold',
  },
  jumlah: {
    fontSize: 13,
    color: WARNA.teksRedup,
    marginTop: 12,
    marginBottom: 12,
  },
  isiDaftar: {
    paddingHorizontal: 16,
  },
  barisKolom: {
    justifyContent: 'space-between',
  },
  kosong: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 32,
  },
  judulKosong: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 12,
  },
  teksKosong: {
    fontSize: 14,
    color: WARNA.teksRedup,
    textAlign: 'center',
    marginTop: 4,
  },
});
