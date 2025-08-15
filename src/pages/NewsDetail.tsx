import { NativeStackScreenProps } from "@react-navigation/native-stack"
import { Image, Pressable, StyleSheet, Text, View } from "react-native"
import { RootStackParamList } from "../route/screen"
import { useState } from "react"

interface NewsInterface {
    "source": {
        "id": string
        "name": string
    },
    "author": string
    "title": string
    "description": string
    "url": string
    "urlToImage": string
    "publishedAt": string
    "content": string
}

type Props = NativeStackScreenProps<RootStackParamList, "NewsDetail">

export default function NewsDetail({ navigation, route }: Props) {

    const [newsDetail, setNewsDetail] = useState<NewsInterface>(route.params.Data)

    return (
        <View style={styles.container}>

            <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
                <Text style={{ ...styles.title, borderWidth: 1, borderRadius: 10, padding: 3, borderColor: 'grey' }}>{"BACK"}</Text>
            </Pressable>

            <Text style={styles.title}>NEWS Detail</Text>

            <View style={styles.box} >
                <View style={{ height: "40%" }}>
                    <Image source={{ uri: newsDetail.urlToImage }} style={{ height: '100%', width: '100%', resizeMode: 'center' }} />
                </View>

                <Text style={styles.newsTitle}>{newsDetail.author}</Text>
                <Text style={styles.newsBio}>{newsDetail.title}</Text>
                <Text style={styles.newsBio}>{newsDetail.description}</Text>
                <Text style={styles.newsBio}>{newsDetail.content}</Text>
            </View>

        </View >
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white'
    },
    backBtn: {
        position: 'absolute',
        left: 20,
        top: 1,
    },
    title: {
        textAlign: 'center',
        color: 'black',
        fontSize: 18,
        marginVertical: 15,
        fontWeight: 'bold'
    },
    newsTitle: {
        color: 'black',
        fontSize: 16,
        marginVertical: 8,
        fontWeight: 'bold'
    },
    newsBio: {
        color: 'black',
        fontSize: 15,
    },
    box: {
        backgroundColor: 'white',
        elevation: 10,
        gap: 10,
        margin: 5,
        marginHorizontal: 20,
        padding: 10,
        borderRadius: 10
    },
});