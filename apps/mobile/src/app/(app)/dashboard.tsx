import { View, Text } from 'react-native';

export default function DashboardScreen() {
  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="mb-4 text-2xl font-bold">Tableau de Bord</Text>
      <View className="mb-4 rounded-xl bg-white p-4 shadow-sm">
        <Text className="text-gray-500">Cours cette semaine</Text>
        <Text className="text-3xl font-bold text-blue-700">12</Text>
      </View>
      <View className="mb-4 rounded-xl bg-white p-4 shadow-sm">
        <Text className="text-gray-500">Messages non lus</Text>
        <Text className="text-3xl font-bold text-blue-700">5</Text>
      </View>
      <View className="mb-4 rounded-xl bg-white p-4 shadow-sm">
        <Text className="text-gray-500">Prochains devoirs</Text>
        <Text className="text-3xl font-bold text-blue-700">3</Text>
      </View>
    </View>
  );
}
