import React, { useState, useEffect } from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Note } from '../types';

type Props = {
  initialNote?: Partial<Note>;
  onSubmit: (data: { title: string; content: string; date: string }) => void;
  onCancel?: () => void;
};

export const NoteForm: React.FC<Props> = ({ initialNote, onSubmit, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [date, setDate] = useState('');

  const isEditing = !!initialNote?._id;

  useEffect(() => {
    if (initialNote) {
      setTitle(initialNote.title || '');
      setContent(initialNote.content || '');
      setDate(
        initialNote.date
          ? new Date(initialNote.date).toISOString().substring(0, 10)
          : ''
      );
    }
  }, [initialNote]);

  const handleSubmit = () => {
    const today = new Date().toISOString().substring(0, 10);
    onSubmit({
      title: title.trim(),
      content: content.trim(),
      date: date || today,
    });

    if (!isEditing) {
      setTitle('');
      setContent('');
      setDate('');
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>
        {isEditing ? 'Editar anotação' : 'Nova anotação'}
      </Text>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Título</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o título"
          placeholderTextColor="#9CA3AF"
          value={title}
          onChangeText={setTitle}
        />
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Anotação</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Digite a anotação da aula..."
          placeholderTextColor="#9CA3AF"
          value={content}
          onChangeText={setContent}
          multiline
        />
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Data</Text>
        <TextInput
          style={styles.input}
          placeholder="AAAA-MM-DD (opcional)"
          placeholderTextColor="#9CA3AF"
          value={date}
          onChangeText={setDate}
        />
      </View>

      <View style={styles.buttonsRow}>
        {onCancel && (
          <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={onCancel}>
            <Text style={[styles.buttonText, styles.secondaryButtonText]}>Cancelar</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={[styles.button, styles.primaryButton]} onPress={handleSubmit}>
          <Text style={[styles.buttonText, styles.primaryButtonText]}>Salvar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  fieldGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 4,
  },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: '#111827',
    backgroundColor: '#F9FAFB',
  },
  textArea: {
    height: 90,
    textAlignVertical: 'top',
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 999,
    marginLeft: 8,
  },
  primaryButton: {
    backgroundColor: '#FFCC00', // amarelo Notas iOS
  },
  primaryButtonText: {
    color: '#111827',
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#E5E7EB',
  },
  secondaryButtonText: {
    color: '#374151',
    fontWeight: '500',
  },
  buttonText: {
    fontSize: 14,
  },
});