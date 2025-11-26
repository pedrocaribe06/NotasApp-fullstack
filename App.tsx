import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  FlatList,
  Text,
  ActivityIndicator,
  StyleSheet,
  Alert,
  StatusBar,
} from 'react-native';
import { Note } from './src/types';
import { fetchNotes, createNote, updateNote, deleteNote } from './src/api';
import { NoteItem } from './src/components/NoteItem';
import { NoteForm } from './src/components/NoteForm';

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const loadNotes = async () => {
    try {
      setLoading(true);
      const data = await fetchNotes();
      setNotes(data);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar as anotações');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleCreate = async (data: { title: string; content: string; date: string }) => {
    try {
      const newNote = await createNote(data);
      setNotes(prev => [newNote, ...prev]);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível criar a anotação');
    }
  };

  const handleUpdate = async (data: { title: string; content: string; date: string }) => {
    if (!editingNote) return;
    try {
      const updated = await updateNote(editingNote._id, data);
      setNotes(prev => prev.map(n => (n._id === updated._id ? updated : n)));
      setEditingNote(null);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar a anotação');
    }
  };

  const handleDelete = async (note: Note) => {
    try {
      await deleteNote(note._id);
      setNotes(prev => prev.filter(n => n._id !== note._id));
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível excluir a anotação');
    }
  };

  const onSubmit = editingNote ? handleUpdate : handleCreate;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <Text style={styles.appTitle}>Notas</Text>
          <Text style={styles.appSubtitle}>Anotações de aula</Text>
        </View>

        <NoteForm
          initialNote={editingNote ?? undefined}
          onSubmit={onSubmit}
          onCancel={editingNote ? () => setEditingNote(null) : undefined}
        />

        <View style={styles.listContainer}>
          {loading ? (
            <ActivityIndicator size="large" color="#FFCC00" />
          ) : (
            <FlatList
              data={notes}
              keyExtractor={item => item._id}
              renderItem={({ item }) => (
                <NoteItem
                  note={item}
                  onEdit={() => setEditingNote(item)}
                  onDelete={() => handleDelete(item)}
                />
              )}
              ListEmptyComponent={
                <Text style={styles.emptyText}>Nenhuma anotação ainda.</Text>
              }
              contentContainerStyle={notes.length === 0 && { flex: 1, justifyContent: 'center' }}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F2F2F7', // cinza iOS
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  headerContainer: {
    marginBottom: 8,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111827',
  },
  appSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  listContainer: {
    flex: 1,
    marginTop: 4,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 16,
    color: '#9CA3AF',
    fontSize: 14,
  },
});

export default App;