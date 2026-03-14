import { View, Text, Button, StyleSheet } from "react-native";

type Props = {
  text: string;
  id: string;
  onDelete: (id: string) => void;
};

export default function NoteItem({ text, id, onDelete }: Props) {
  return (
    <View style={styles.note}>
      <Text>{text}</Text>
      <Button title="Delete" onPress={() => onDelete(id)} />
    </View>
  );
}

const styles = StyleSheet.create({
  note: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
  },
});