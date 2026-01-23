import { View, Text } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux';
const CheckStore = () => {
const apiCache = useSelector(state => state.api.queries);
        
 // console.log('RTK Query Cache:', apiCache);

  return (
    <></>
  )
}

export default CheckStore