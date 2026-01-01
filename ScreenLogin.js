import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet, TouchableOpacity } from "react-native";
import axios from "axios";

export default function ScreenLogin({ navigation }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const get_user = () => {
        if (username && password) {
            axios.get("http://192.168.100.250:3000/user1/" + username)
                .then(res => {
                    const user = res.data;
                    if (user.password === password) {
                        Alert.alert("Welcome!");
                        navigation.navigate("Dashboard");
                    } else {
                        Alert.alert("Wrong Password!");
                    }
                })
                .catch(err => {
                    Alert.alert(JSON.stringify(err.response ? err.response.data : err.message));
                    console.error(err);
                });
        } else {
            Alert.alert("You must fill the form!");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>

            <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={styles.input} />
            <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />

            <Button title="Login" onPress={get_user} />

            <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                <Text style={styles.link}>No account? Register</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 20 },
    title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
    input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 6, marginBottom: 12 },
    link: { color: "blue", marginTop: 10, textAlign: "center" },
});
