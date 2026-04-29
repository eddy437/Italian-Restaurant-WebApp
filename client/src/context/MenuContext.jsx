import React, { createContext, useContext, useState, useCallback } from 'react'
import { getAllDishes } from '../services/menuService'

export const CATEGORIES = [
  'Caviar',
  'Starters',
  'Salads',
  'Sandwiches',
  'Soups',
  'Small-Plates',
  'Pasta',
  'Risotto',
  'Mains',
  'Bar',
  'Coffee',
  'Desserts',
]

const MenuContext = createContext(null)

export const useMenu = () => {
  const context = useContext(MenuContext)
  if (!context) throw new Error('useMenu must be used within MenuProvider')
  return context
}

export const MenuProvider = ({ children }) => {
  const [dishes, setDishes] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchDishes = useCallback(async (params = {}) => {
    setLoading(true)
    setError(null)
    try {
      const data = await getAllDishes(params)
      setDishes(data.dishes || data)
    } catch (err) {
      setError(err.message || 'Failed to load menu')
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchDishesByCategory = useCallback(
    async (category) => {
      return fetchDishes({ category })
    },
    [fetchDishes]
  )

  return (
    <MenuContext.Provider
      value={{
        dishes,
        loading,
        error,
        fetchDishes,
        fetchDishesByCategory,
        categories: CATEGORIES,
      }}
    >
      {children}
    </MenuContext.Provider>
  )
}
