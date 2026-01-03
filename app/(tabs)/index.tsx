import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

/* Define the structure of a Task */
type Task = {
  id: string;
  title: string;
  completed: boolean;
};

export default function App() {
  // State for input text
  const [taskText, setTaskText] = useState<string>("");

  // State for list of tasks
  const [tasks, setTasks] = useState<Task[]>([]);

  // Add a new task
  const addTask = () => {
    if (taskText.trim() === "") {
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title: taskText,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskText("");
  };

  // Toggle task completion
  const toggleTask = (id: string) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updatedTasks);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="list-circle" size={32} color="#007bff" />
        <Text style={styles.heading}>Task Manager</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="What needs to be done?"
        value={taskText}
        onChangeText={setTaskText}
      />

      <TouchableOpacity style={styles.addButton} onPress={addTask}>
        <Ionicons name="add-circle" size={20} color="#fff" style={styles.addIcon} />
        <Text style={styles.addButtonText}>Add Task</Text>
      </TouchableOpacity>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.taskItem, item.completed && styles.completedItem]}
            onPress={() => toggleTask(item.id)}
          >
            <Ionicons
              name={item.completed ? "checkmark-circle" : "radio-button-off"}
              size={24}
              color={item.completed ? "#4CAF50" : "#666"}
              style={styles.taskIcon}
            />
            <Text
              style={[
                styles.taskText,
                item.completed && styles.completedTask,
              ]}
            >
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="clipboard-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No tasks yet</Text>
            <Text style={styles.emptySubtext}>Add your first task above!</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginLeft: 10,
    color: "#333",
  },
  input: {
    borderWidth: 2,
    borderColor: "#ddd",
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: "#fff",
    fontSize: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  addIcon: {
    marginRight: 8,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  completedItem: {
    backgroundColor: "#f0f8f0",
    borderLeftWidth: 4,
    borderLeftColor: "#4CAF50",
  },
  taskIcon: {
    marginRight: 15,
  },
  taskText: {
    fontSize: 16,
    color: "#333",
    flex: 1,
  },
  completedTask: {
    textDecorationLine: "line-through",
    color: "#888",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    color: "#666",
    marginTop: 10,
    fontWeight: "500",
  },
  emptySubtext: {
    fontSize: 14,
    color: "#999",
    marginTop: 5,
  },
});
