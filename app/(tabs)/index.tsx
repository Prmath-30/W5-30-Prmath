import { useState, useEffect } from 'react'
import {View , Text , FlatList, TouchableOpacity, StyleSheet} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

type Snack = {
    snackName : string,
    snackPrice : string
}

export default function Home(){

    const [allSnack, setAllSnack] = useState<Snack[]>([])

    useEffect(()=>{
        loadSnack()
    },[allSnack])

    async function  loadSnack(){
        const data = await AsyncStorage.getItem("snack")
        if(data != null)
            setAllSnack(JSON.parse(data)
        )
    }

    async function removeSnack(index : number) {
        const newSnack = allSnack.filter((_, i) => i != index)
        setAllSnack(newSnack)
        await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
    }
    return (
        <View style={homeStyle.container}>
            <Text style={homeStyle.title}>ขนม</Text>

           {/* x = [1,2,3,4] x[2] */}
            
            <FlatList
                data={allSnack}
                keyExtractor={(_, i) => i.toString()}
                renderItem={({item , index}) => (
                    <View style={homeStyle.card}>
                        <Text style={homeStyle.snackName}>ชื่อ  : {item.snackName.toString()}</Text>
                        <Text style={homeStyle.snackPrice}>ราคา  : {item.snackPrice.toString()}</Text>
                        <TouchableOpacity style={homeStyle.deleteButton} onPress={() => removeSnack(index)}>
                            <Text style={homeStyle.deleteText}>ลบ</Text>
                        </TouchableOpacity>
                    </View>
                )}

                
            />
        </View>
    )
}

const homeStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FCFBFA', // สีขาวนวล (Off-white)
        paddingHorizontal: 20,
        paddingTop: 60,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#4A4A4A',
        marginBottom: 20,
        letterSpacing: -0.5,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24, // โค้งมนแบบละมุน
        padding: 20,
        marginBottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
        // เงาแบบฟุ้งกระจาย (Soft Shadow)
        shadowColor: '#E0D7D0',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 5,
    },
    infoContainer: {
        flex: 1,
    },
    snackName: {
        fontSize: 18,
        fontWeight: '700',
        color: '#2D3436',
        marginBottom: 4,
        marginRight: 50
    },
    snackPrice: {
        fontSize: 16,
        color: '#FF9F43', // สีส้มพาสเทล ดูน่ากิน
        fontWeight: '600',
    },
    deleteButton: {
        backgroundColor: '#FFF0F0', // แดงอ่อนมากๆ
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 12,
        marginLeft:20
    },
    deleteText: {
        color: '#FF7675',
        fontWeight: '700',
        fontSize: 14,
    }
})