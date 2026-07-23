import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  TextInput,
  Image,
} from "react-native";
import { useEffect, useState } from "react";
import { supabase } from "../../utils/hooks/supabase";
import StoriesBitmoji from "../components/StoriesBitmoji";

import defaultPhoto from "../../assets/snapchat/defaultprofile.png";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 50,
    backgroundColor: "#e5e5e5",
    marginTop: 15,
    marginHorizontal: 14,
    marginBottom: 10,
    paddingHorizontal: 16,
    borderRadius: 25,
  },

  searchInput: {
    flex: 1,
    height: "100%",
    fontSize: 17,
    color: "black",
  },

  searchIcon: {
    fontSize: 18,
    marginLeft: 8,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },

  personCard: {
    backgroundColor: "white",
    marginBottom: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },

  personRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  profilePicture: {
    width: 58,
    height: 58,
    borderRadius: 29,
    marginRight: 12,
    resizeMode: "contain",
  },

  storiesBitmojiContainer: {
    width: 58,
    height: 58,
    borderRadius: 29,
    marginRight: 12,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  personInfo: {
    flex: 1,
  },

  personName: {
    fontSize: 18,
    fontWeight: "500",
  },

  username: {
    fontSize: 14,
    color: "#777777",
    marginTop: 2,
  },

  contactText: {
    fontSize: 11,
    color: "#999999",
    marginTop: 3,
  },

  arrowButton: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },

  arrowText: {
    fontSize: 28,
    fontWeight: "bold",
    lineHeight: 28,
  },

  addButton: {
    backgroundColor: "#eeeeee",
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 24,
  },

  addButtonText: {
    fontSize: 17,
    fontWeight: "600",
  },

  closeButton: {
    paddingLeft: 14,
    paddingVertical: 10,
  },

  closeText: {
    fontSize: 26,
    color: "#666666",
    fontWeight: "300",
  },

  interestsBox: {
    marginTop: 14,
    padding: 14,
    borderRadius: 18,
    backgroundColor: "#f3f3f3",
  },

  interestsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  interestsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  interest: {
    backgroundColor: "#e0e0e0",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    fontSize: 14,
    fontWeight: "600",
  },

  highlightedInterest: {
    backgroundColor: "#fffc00",
    borderWidth: 2,
    borderColor: "black",
  },

  noResults: {
    textAlign: "center",
    color: "#777777",
    fontSize: 16,
    marginTop: 30,
  },

  noTagsWarning: {
    textAlign: "center",
    color: "#cc0000",
    fontSize: 13,
    marginTop: 8,
    paddingHorizontal: 16,
  },

  footer: {
    height: 30,
  },
});

const SectionListBasics = () => {
  const [tags, setTags] = useState([]);
  const [people, setPeople] = useState([]);
  const [openInterests, setOpenInterests] = useState({});
  const [searchText, setSearchText] = useState("");
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    const getTagsAndUsers = async () => {
      try {
        const [tagsResponse, peopleResponse] = await Promise.all([
          supabase.from("tags").select("tag"),
          supabase.from("Users").select("*"),
        ]);

        if (tagsResponse.error) {
          console.error(
            "Error fetching tags:",
            tagsResponse.error.message
          );

          setLoadError(
            `Tags error: ${tagsResponse.error.message}`
          );

          return;
        }

        if (peopleResponse.error) {
          console.error(
            "Error fetching people:",
            peopleResponse.error.message
          );

          setLoadError(
            `People error: ${peopleResponse.error.message}`
          );

          return;
        }

        const returnedTags = tagsResponse.data || [];
        const returnedPeople = peopleResponse.data || [];

        // Convert the tags into strings and remove duplicates.
        const uniqueTags = [
          ...new Set(
            returnedTags
              .map((tagObject) => {
                return tagObject.tag;
              })
              .filter((tag) => {
                return tag;
              })
          ),
        ];

        const finalizedPeople = returnedPeople.map(
          (person, personIndex) => {
            // Give each person a separate copy of the tags.
            const shuffledTags = [...uniqueTags];

            // Shuffle the tags.
            for (
              let currentIndex = shuffledTags.length - 1;
              currentIndex > 0;
              currentIndex--
            ) {
              const randomIndex = Math.floor(
                Math.random() * (currentIndex + 1)
              );

              const temporaryTag =
                shuffledTags[currentIndex];

              shuffledTags[currentIndex] =
                shuffledTags[randomIndex];

              shuffledTags[randomIndex] =
                temporaryTag;
            }

            // Select up to three different interests.
            const selectedTags =
              shuffledTags.slice(0, 3);

            // Person 1 gets 1 highlighted interest.
            // Person 2 gets 2.
            // Person 3 gets 3.
            // Then the pattern repeats.
            let highlightedAmount =
              (personIndex % 3) + 1;

            highlightedAmount = Math.min(
              highlightedAmount,
              selectedTags.length
            );

            const personInterests = selectedTags.map(
              (tag, interestIndex) => {
                return {
                  name: tag,
                  highlighted:
                    interestIndex < highlightedAmount,
                };
              }
            );

            return {
              ...person,
              interests: personInterests,
              profile_picture: defaultPhoto,
            };
          }
        );

        console.log("Unique tags:", uniqueTags);
        console.log(
          "Finalized people:",
          finalizedPeople
        );

        setLoadError(null);
        setTags(uniqueTags);
        setPeople(finalizedPeople);
      } catch (error) {
        console.error(
          "Unexpected error:",
          error.message
        );

        setLoadError(error.message);
      }
    };

    getTagsAndUsers();
  }, []);

  const toggleInterests = (personId) => {
    setOpenInterests((currentOpenInterests) => {
      return {
        ...currentOpenInterests,
        [personId]:
          !currentOpenInterests[personId],
      };
    });
  };

  const removePerson = (personId) => {
    setPeople((currentPeople) => {
      return currentPeople.filter((person) => {
        return person.id !== personId;
      });
    });
  };

  const filteredPeople = people.filter((person) => {
    const search = searchText
      .toLowerCase()
      .trim();

    const name = String(person?.name ?? "");
    const username = String(
      person?.username ?? ""
    );

    return (
      name.toLowerCase().includes(search) ||
      username.toLowerCase().includes(search)
    );
  });

  return (
    <View style={styles.container}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search friends..."
            placeholderTextColor="#999999"
            value={searchText}
            onChangeText={setSearchText}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.searchIcon}>
            🔍
          </Text>
        </View>

        <Text style={styles.title}>
          Quick Add
        </Text>

        {loadError && (
          <Text style={styles.noTagsWarning}>
            Load error: {loadError}
          </Text>
        )}

        {!loadError &&
          tags.length === 0 &&
          people.length > 0 && (
            <Text style={styles.noTagsWarning}>
              No interests were found in the tags
              table.
            </Text>
          )}

        {!loadError &&
          filteredPeople.length === 0 && (
            <Text style={styles.noResults}>
              No people found
            </Text>
          )}

        {filteredPeople.map((person) => {
          const interestsAreOpen =
            openInterests[person.id];

          const highlightedInterestCount = (
            person.interests || []
          ).filter((interest) => {
            return interest.highlighted;
          }).length;

          const normalizedName = String(
            person.name || ""
          )
            .trim()
            .toLowerCase();

          // This also works if the database contains
          // a last name, such as "Ricardo Garcia".
          const firstName =
            normalizedName.split(" ")[0];

          const usesStoriesBitmoji =
            firstName === "ricardo" ||
            firstName === "edward";

          return (
            <View
              key={person.id}
              style={styles.personCard}
            >
              <View style={styles.personRow}>
                {usesStoriesBitmoji ? (
                  <View
                    style={
                      styles.storiesBitmojiContainer
                    }
                    pointerEvents="none"
                  >
                    <StoriesBitmoji />
                  </View>
                ) : (
                  <Image
                    source={
                      person.profile_picture ||
                      defaultPhoto
                    }
                    style={styles.profilePicture}
                  />
                )}

                <View style={styles.personInfo}>
                  <Text style={styles.personName}>
                    {person.name || "Unknown User"}
                  </Text>

                  {person.username && (
                    <Text style={styles.username}>
                      {person.username}
                    </Text>
                  )}

                  <Text style={styles.contactText}>
                    IN MY CONTACTS
                  </Text>
                </View>

                <Pressable
                  style={styles.arrowButton}
                  onPress={() => {
                    toggleInterests(person.id);
                  }}
                >
                  <Text style={styles.arrowText}>
                    {interestsAreOpen
                      ? "⌃"
                      : "⌄"}
                  </Text>
                </Pressable>

                {highlightedInterestCount >= 2 && (
                  <Pressable
                    style={styles.addButton}
                  >
                    <Text
                      style={styles.addButtonText}
                    >
                      ♙+ Add
                    </Text>
                  </Pressable>
                )}

                <Pressable
                  style={styles.closeButton}
                  onPress={() => {
                    removePerson(person.id);
                  }}
                >
                  <Text style={styles.closeText}>
                    ×
                  </Text>
                </Pressable>
              </View>

              {interestsAreOpen && (
                <View style={styles.interestsBox}>
                  <Text
                    style={styles.interestsTitle}
                  >
                    Interests
                  </Text>

                  <View
                    style={
                      styles.interestsContainer
                    }
                  >
                    {(person.interests || [])
                      .length === 0 && (
                      <Text
                        style={{
                          color: "#999999",
                          fontSize: 13,
                        }}
                      >
                        No interests available
                      </Text>
                    )}

                    {(person.interests || []).map(
                      (interest, index) => {
                        return (
                          <Text
                            key={`${person.id}-${interest.name}-${index}`}
                            style={[
                              styles.interest,
                              interest.highlighted &&
                                styles.highlightedInterest,
                            ]}
                          >
                            {interest.name}
                          </Text>
                        );
                      }
                    )}
                  </View>
                </View>
              )}
            </View>
          );
        })}

        <View style={styles.footer} />
      </ScrollView>
    </View>
  );
};

export default SectionListBasics;