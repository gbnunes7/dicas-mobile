import { Bell, Search } from "lucide-react-native";
import { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Accordion from "react-native-collapsible/Accordion";
import MainContainer from "../components/global-components/MainContainer";
import ChevronHandleBack from "../components/profile/ChevronHandleBack";
import { renderContent, renderHeader } from "../components/profile/faq/Render";
import useAuth from "../hooks/useAuth";
import useFAQ from "../hooks/useFAQ";

const FAQScreen = () => {
  const [activeSections, setActiveSections] = useState<number[]>([]);
  const [search, setSearch] = useState<string>("");

  const { useFaqQuery } = useFAQ();

  const { data: faqData, isLoading } = useFaqQuery();

  const { user } = useAuth();


  const dataFiltered = faqData?.filter((item) =>
    item.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainContainer>
      <View className="flex-row items-center pb-2 bg-white">
        <ChevronHandleBack />
        <View className="flex-1 flex-row items-center bg-[#FFE1D6] rounded-lg px-3 py-1 ml-3">
          <Search size={18} color="#FF6B47" />
          <TextInput
            className="flex-1 ml-2 text-[#FF6B47]"
            placeholder={`${user?.name}, qual é sua dúvida?`}
            placeholderTextColor="#000"
            value={search}
            onChangeText={setSearch}
          />
        </View>
        <TouchableOpacity className="ml-4">
          <Bell size={22} color="#FF6B47" />
        </TouchableOpacity>
      </View>

      <ScrollView className="mt-2">
        {isLoading && (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#FF6B47" />
          </View>
        )}
        {faqData && faqData.length === 0 && (
          <View className="flex-1 items-center justify-center">
            <TextInput className="text-lg text-gray-500">
              Nenhuma pergunta encontrada.
            </TextInput>
          </View>
        )}
        {faqData && faqData.length > 0 && (
          <Accordion
            sections={dataFiltered ?? []}
            activeSections={activeSections}
            renderHeader={renderHeader}
            renderContent={renderContent}
            onChange={setActiveSections}
            underlayColor="transparent"
          />
        )}
      </ScrollView>
    </MainContainer>
  );
};

export default FAQScreen;
