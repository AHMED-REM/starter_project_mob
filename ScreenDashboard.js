import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Button, Alert, StyleSheet } from "react-native";
import axios from "axios";
import UserCard from "./UserCard";

export default function ScreenDashboard({ navigation }) {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios.get("http://192.168.100.250:3000/users")
            .then(res => setUsers(res.data))
            .catch(err => {
                Alert.alert(JSON.stringify(err.response ? err.response.data : err.message));
                console.error(err);
            });
    }, []);

    const handleDelete = (id) => {
        axios.delete("http://192.168.100.250:3000/users/" + id)
            .then(res => {
                Alert.alert(res.data.message);
                setUsers(users.filter(u => u.id_user !== id));
            })
            .catch(err => {
                Alert.alert(JSON.stringify(err.response ? err.response.data : err.message));
                console.error(err);
            });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Dashboard</Text>
            <Button title="Logout" color="crimson" onPress={() => navigation.navigate("Login")} />
            <ScrollView contentContainerStyle={styles.cardsContainer}>
                {users.map(user => (
                    <UserCard key={user.id_user} user={user} onDelete={handleDelete} />
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    title: { fontSize: 24, fontWeight: "bold", textAlign: "center", marginVertical: 20 },
    cardsContainer: { paddingVertical: 20 },
});
