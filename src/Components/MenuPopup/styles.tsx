import { StyleSheet } from "react-native";
import { heightPixel, widthPixel } from "../../Utils/helpers";

const styles = StyleSheet.create({
    overlay: { flex: 1, justifyContent: 'flex-start', alignItems: 'flex-end' },
    menu: { backgroundColor: '#fff', borderRadius: widthPixel(10), padding: widthPixel(10), minWidth: 180, marginTop: 60, marginRight: 20 },
    item: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
    text: { textAlign: 'center', fontSize: 16 },
  });

  export default styles;    