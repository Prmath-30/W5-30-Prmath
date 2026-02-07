import { useState, useEffect } from 'react'
import {View , Text , TextInput , TouchableOpacity , StyleSheet} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function     Add(){
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [allSnack, setAllSnack] = useState("")

    useEffect(()=>{
        loadSnack()
    },[])

    async function  loadSnack(){
        const data = await AsyncStorage.getItem("snack")
        if(data != null)
        setAllSnack(JSON.parse(data)
        )
    }

    async function addSnack() {
        const snack = {
            snackName : name,
            snackPrice : price 
        }
        console.log(snack)

        const newSnack = [...allSnack, snack]
        await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
        setName("")
        setPrice("")
    }

    return (
        <View style={myStyle.container}>
            <Text style={myStyle.title}>เพิ่มข้อมูล {name} {price}</Text>
                 {/* ช่องรับชื่อ */}
            <TextInput style={myStyle.input} value={name} onChangeText={setName} placeholder='กรุณากรอกชื่อขนม'/>
            {/* ช่องรับราคา */}
            <TextInput style={myStyle.input} value={price} onChangeText={setPrice} placeholder='กรุณากรอกราคา' />

            <TouchableOpacity onPress={addSnack} style={myStyle.button}>
                <Text style={myStyle.buttonText}>บันทึก</Text>
            </TouchableOpacity>
        </View>

    )
}
const myStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FCFBFA',
        paddingHorizontal: 25,
        paddingTop: 80,
    },
    title: {
        fontSize: 30,
        fontWeight: '800',
        color: '#4A4A4A',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#A0A0A0',
        marginBottom: 40,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: '#4A4A4A',
        marginBottom: 8,
        marginLeft: 4,
    },
    input: {
        backgroundColor: '#FFFFFF',
        height: 60,
        borderRadius: 18,
        paddingHorizontal: 20,
        fontSize: 16,
        color: '#2D3436',
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#F0F0F0',
        // เงาเบาๆ
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    button: {
        backgroundColor: '#55E6C1', // สีเขียวมินต์สว่าง
        height: 60,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        shadowColor: '#55E6C1',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 8,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '800',
    }
})