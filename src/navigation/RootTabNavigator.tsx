import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Text } from 'react-native'
import VendasDiaScreen from '../screens/VendasDiaScreen'
import TradeMktScreen from '../screens/TradeMktScreen'
import ProdutosScreen from '../screens/ProdutosScreen'
import CashFlowScreen from '../screens/CashFlowScreen'
import ChatScreen from '../screens/ChatScreen'
import { COLORS } from '../constants/labels'
import type { RootTabParamList } from './types'

const Tab = createBottomTabNavigator<RootTabParamList>()

const icon = (emoji: string) => ({ focused }: { focused: boolean }) => (
  <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>{emoji}</Text>
)

export default function RootTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarStyle: {
          backgroundColor: COLORS.card,
          borderTopColor: COLORS.border,
        },
        tabBarLabelStyle: { fontSize: 10, marginBottom: 2 },
      }}
    >
      <Tab.Screen
        name="TradeMkt"
        component={TradeMktScreen}
        options={{ title: 'Trade Mkt', tabBarIcon: icon('🏪') }}
      />
      <Tab.Screen
        name="VendasDia"
        component={VendasDiaScreen}
        options={{ title: 'Vendas Dia', tabBarIcon: icon('📅') }}
      />
      <Tab.Screen
        name="Produtos"
        component={ProdutosScreen}
        options={{ title: 'Produtos', tabBarIcon: icon('🛒') }}
      />
      <Tab.Screen
        name="CashFlow"
        component={CashFlowScreen}
        options={{ title: 'Caixa', tabBarIcon: icon('💰') }}
      />
      <Tab.Screen
        name="Chat"
        component={ChatScreen}
        options={{ title: 'Chat IA', tabBarIcon: icon('💬') }}
      />
    </Tab.Navigator>
  )
}
