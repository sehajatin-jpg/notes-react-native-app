import { useState } from "react";
import { View, TextInput, Button, FlatList, StyleSheet } from "react-native";

import NoteItem from "../components/NoteItem";

type Note = {
  id: string;
  text: string;
};

export default function NotesScreen() {
  const [noteText, setNoteText] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);

  function addNote() {
    if (noteText.trim() === "") return;

    setNotes((prev) => [
      ...prev,
      { id: Math.random().toString(), text: noteText },
    ]);

    setNoteText("");
  }

  function deleteNote(id: string) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Write a note..."
        style={styles.input}
        value={noteText}
        onChangeText={setNoteText}
      />

      <Button title="Add Note" onPress={addNote} />

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteItem text={item.text} id={item.id} onDelete={deleteNote} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30 },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
    padding: 10,
  },
});