import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function UserCard({ user, onDelete }) {
    return (
        <View style={styles.card}>
            <Text style={styles.username}>{user.username}</Text>
            <Text>{user.fname} {user.lname}</Text>
            <Text>Email: {user.email}</Text>
            <Text>Phone: {user.phone}</Text>

            <Button title="Delete" color="crimson" onPress={() => onDelete(user.id_user)} />
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
    },
    username: { fontWeight: "bold", fontSize: 16, marginBottom: 6 },
});
