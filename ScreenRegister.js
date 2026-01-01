import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import axios from "axios";

export default function ScreenRegister({ navigation }) {
    const [fname, setFname] = useState("");
    const [lname, setLname] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const add_new_user = () => {
        if (fname && lname && email && phone && username && password) {
            axios.post("http://192.168.100.250:3000/newuser", { fname, lname, email, phone, username, password })
                .then(res => {
                    const response = res.data;
                    if (response.message === "User added") {
                        Alert.alert("Account created successfully! Id: " + response.id);
                        navigation.navigate("Login");
                    } else {
                        Alert.alert("A problem occurred when registering!");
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
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Create Account</Text>

            <TextInput placeholder="First name" value={fname} onChangeText={setFname} style={styles.input} />
            <TextInput placeholder="Last name" value={lname} onChangeText={setLname} style={styles.input} />
            <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" />
            <TextInput placeholder="Phone" value={phone} onChangeText={setPhone} style={styles.input} keyboardType="phone-pad" />
            <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={styles.input} />
            <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />

            <Button title="Register" onPress={add_new_user} />

            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={styles.link}>Already have an account? Login</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, justifyContent: "center", padding: 20 },
    title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
    input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 6, marginBottom: 12 },
    link: { color: "#007bff", textAlign: "center", marginTop: 10 },
});
