import { useEffect, useState } from 'react';
import { Dimensions, FlatList, Image, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { RootStackParamList } from '../route/screen';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import moment from 'moment';
import DateTimePickerModal from "react-native-modal-datetime-picker"

type Props = NativeStackScreenProps<RootStackParamList, "NewsScreen">
const HEIGHT = Dimensions.get('screen').height
const WIDTH = Dimensions.get('screen').width

function NewsScreen({ navigation, route }: Props) {

    const [newsData, setNewsData] = useState<NewsInterface[]>([])
    const [error, setError] = useState<string>("")
    const [isTimeVisible, setIsTimeVisible] = useState<boolean>(false)
    const [todayDate, setTodayDate] = useState<string>("")
    const [refreshing, setRefreshing] = useState<boolean>(false)

    useEffect(() => {
        setNewsData([])
        setError("")
        setIsTimeVisible(false)
        setTodayDate("")
        apiCall()
        // apiCall(moment().format("YYYY-MM-DD"))
    }, [])

    const apiCall = async (date?: string) => {
        try {
            setRefreshing(true)
            // const url = `https://newsapi.org/v2/everything?q=tesla&from=${date}&sortBy=publishedAt&apiKey=258d2c4f61154c1a8e2452297c26a175`
            const url = "https://newsapi.org/v2/everything?q=tesla&from=2025-06-30&sortBy=publishedAt&apiKey=258d2c4f61154c1a8e2452297c26a175"

            const data = await fetch(url)
            const result = await data.json()

            if (result.status == "ok") {
                let temp = result.articles
                if (temp.length > 0) {
                    setNewsData(temp)
                } else {
                    setError("No News for today!")
                }
            } else {
                setError("Something went wrong!")
            }

        } catch (error) {
            setError("Something went wrong!")
        } finally {
            setRefreshing(false)
        }
    }

    const renderItem = ({ item }: { item: NewsInterface }) => {
        return (
            <Pressable style={styles.box} onPress={() => navigation.navigate("NewsDetail", { Data: item })}>

                <View style={{ height: HEIGHT * 0.09, width: WIDTH * 0.9 }}>
                    <Image source={{ uri: item.urlToImage }} style={{ height: '100%', width: '100%', resizeMode: 'center' }} />
                </View>

                <Text style={styles.newsTitle}>{item.author ? item.author : "N/A"}</Text>
                <Text style={styles.newsBio}>{item.title ? item.title : "No news!"}</Text>
            </Pressable>
        )
    }

    return (
        <View style={styles.container}>

            <Text style={styles.title}>NEWS APP</Text>
            {/* <Text style={styles.title}>DATE : {todayDate ? moment(todayDate, "YYYY-MM-DD").format("DD-MMM-YYYY") : moment().format("DD-MMM-YYYY")}</Text> */}

            <FlatList
                data={newsData}
                renderItem={renderItem}
                contentContainerStyle={[error ? styles.errorcontent : styles.content]}
                ItemSeparatorComponent={() => {
                    return (<View style={styles.seprator} />)
                }}
                ListEmptyComponent={() => {
                    return (
                        <View>
                            <Text style={styles.error}>{error}</Text>
                        </View>
                    )
                }}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => { apiCall() }}
                        colors={["black"]}
                    />}
            />

            {isTimeVisible &&
                <DateTimePickerModal
                    mode={"date"}
                    date={new Date()}
                    isVisible={isTimeVisible}
                    onConfirm={(date: Date) => {
                        apiCall(moment(new Date(date)).format("YYYY-MM-DD"))
                    }}
                    onCancel={() => { setIsTimeVisible(false) }}
                />
            }

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white'
    },
    title: {
        textAlign: 'center',
        color: 'black',
        fontSize: 22,
        marginTop: 10,
        marginVertical: 10,
        fontWeight: 'bold'
    },
    content: {
        paddingBottom: 20,
    },
    errorcontent: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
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
    seprator: {
        // height: 0.5,
        // backgroundColor: 'grey',
        // marginHorizontal: 20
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
    error: {
        textAlign: 'center',
        color: 'black',
        fontSize: 20,
        fontWeight: 'bold'
    }
});

export default NewsScreen