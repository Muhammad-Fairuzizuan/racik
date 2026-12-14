import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

export default function KartuResep({ resep }) {
  const totalWaktu = resep.prepTimeMinutes + resep.cookTimeMinutes;

  const gayaKesulitan =
    resep.difficulty === 'Easy'
      ? { badge: styles.badgeMudah, teks: styles.teksMudah }
      : resep.difficulty === 'Medium'
        ? { badge: styles.badgeSedang, teks: styles.teksSedang }
        : { badge: styles.badgeSulit, teks: styles.teksSulit };

  return (
    <View style={styles.kartu}>
      <View style={styles.wadahGambar}>
        <Image
          source={{ uri: resep.image }}
          style={styles.gambar}
          resizeMode="cover"
        />
      </View>
      <View style={styles.info}>
        <View style={styles.barisAtas}>
          <Text style={styles.asal} numberOfLines={1}>
            {resep.cuisine}
          </Text>
          <View style={[styles.badgeKesulitan, gayaKesulitan.badge]}>
            <Text style={[styles.teksKesulitan, gayaKesulitan.teks]}>
              {resep.difficulty}
            </Text>
          </View>
        </View>
        <Text style={styles.nama} numberOfLines={2}>
          {resep.name}
        </Text>
        <View style={styles.barisBawah}>
          <View style={styles.waktu}>
            <Ionicons name="time-outline" size={14} color={WARNA.teksRedup} />
            <Text style={styles.teksWaktu}>{totalWaktu} menit</Text>
          </View>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color={WARNA.bintang} />
            <Text style={styles.teksRating}>{resep.rating.toFixed(1)}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kartu: {
    width: '48%',
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    marginBottom: 16,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
  },
  wadahGambar: {
    backgroundColor: WARNA.latarGambar,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  gambar: {
    width: '100%',
    aspectRatio: 1,
  },
  info: {
    padding: 12,
    gap: 6,
  },
  barisAtas: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 4,
  },
  asal: {
    flex: 1,
    fontSize: 10,
    fontWeight: 'bold',
    color: WARNA.utama,
    textTransform: 'uppercase',
  },
  badgeKesulitan: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeMudah: {
    backgroundColor: WARNA.mudahMuda,
  },
  badgeSedang: {
    backgroundColor: WARNA.sedangMuda,
  },
  badgeSulit: {
    backgroundColor: WARNA.sulitMuda,
  },
  teksKesulitan: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  teksMudah: {
    color: WARNA.mudah,
  },
  teksSedang: {
    color: WARNA.sedang,
  },
  teksSulit: {
    color: WARNA.sulit,
  },
  nama: {
    fontSize: 14,
    fontWeight: '600',
    color: WARNA.teks,
    lineHeight: 18,
    minHeight: 36,
  },
  barisBawah: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  waktu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  teksWaktu: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  teksRating: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
});
