import { Image, Text, View, Button, StyleSheet, Pressable } from "react-native";
import { supabase } from "../../utils/hooks/supabase";
import { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { findAstrologySign } from "../../utils/hooks/supabase";
import { useAuthentication } from "../../utils/hooks/useAuthentication";

const handleSignOut = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Error signing out:", error.message);
    } else {
      // Handle successful sign out (e.g., redirect to login screen)
    }
  } catch (error) {
    console.error("Unexpected error:", error);
  }
};

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { user } = useAuthentication();
  const [astrology, setAstrology] = useState("Pisces");
  //const userSign = findAstrologySign();
  const [tags,setTags] = useState([]);
  const [people,setPeople] = useState([]);

  // const mainUser = {tags: ["Movies", "Hiking", "Gaming"]}
  // const newFriend = {tags: ["Soccer", "Coffee", "Gaming"]}
  

  // function haveCommonTags(){

  //   /*
  //     as we traverse through one persons tags(minimum 1), then we see if the newfriend contains that tag in their array.

  //     if they do have something in common, then highlight it to show they share a tag. else keep looking through the array.


  //   */

  //     for(let i = 0; i < mainUser.tags.length; i++)
  //     {
  //       if (newFriend.)
  //     }
  // }

  useEffect(() => {

    const getTags = async () => {
      try {
        const { data: returnedData, error } =  await supabase.from('tags').select('tag');

        if (error) {
          console.error('Error fetching tags:', error.message);
          return;
        }

        console.log('Tags returned:', returnedData);
        setTags(returnedData);

      } catch (error) {
        console.error('Unexpected error:', error.message);
      }
    };

    const getPeople = async () => {
      try {
        const { data: returnedData, error } =  await supabase.from('Users').select('*');

        if (error) {
          console.error('Error fetching tags:', error.message);
          return;
        }

        console.log('Tags returned:', returnedData);
        setPeople(returnedData);

      } catch (error) {
        console.error('Unexpected error:', error.message);
      }
    };


    getTags();
  }, []);


  return (
    <View style={{ alignItems: "center" }}>
      <Image
        source={{ uri: "https://i.imgur.com/FxsJ3xy.jpg" }}
        style={{ width: 150, height: 150, borderRadius: 150 / 2 }}
      />
      <Text
        style={{
          justifyContents: "center",
          textAlign: "center",
        }}
      >
        {user &&
          user.user_metadata &&
          user.user_metadata.email.slice(
            0,
            user.user_metadata.email.indexOf("@"), // gets part before @ of email address, should use profile username instead
          )}
      </Text>
      {/* <Button
        onPress={() => {
          navigation.navigate("Astrology");
        }}
        title={astrology}
        color="#841584"
        accessibilityLabel="Learn more about this purple button"
      /> */}
      <Button onPress={handleSignOut} title="Log Out" />
      <Pressable>
        <Button
          onPress={() => {
            navigation.navigate("Settings", {});
          }}
          title="Settings"
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "column",
    alignItems: "center",
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 150 / 2,
    alignItems: "center",
  },
});
