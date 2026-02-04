// import React, { memo } from 'react';
// import { Text, TouchableOpacity } from 'react-native';

// const CategoryItem = ({ item, activeCategory, onPress }) => {
//   const isActive = activeCategory === item.category;

//   return (
//     <TouchableOpacity
//       onPress={() => onPress(item.category)}
//       className={`h-16 px-3 justify-center border-b border-gray-200 ${
//         isActive ? 'bg-blue-600' : 'bg-gray-50'
//       }`}
//     >
//       <Text
//         numberOfLines={2}
//         className={`text-[13px] ${
//           isActive ? 'text-white font-semibold' : 'text-gray-800'
//         }`}
//       >
//         {item.category === 'all' ? 'All Services' : item.category}
//       </Text>
//     </TouchableOpacity>
//   );
// };

// export default memo(CategoryItem);
import React, { memo, useEffect } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { clearSearch } from '../../../redux/slices/searchSlice';
  
const CategoryItem = ({ item, activeCategory, onPress, disabled }) => {
  const dispatch = useDispatch()
  const isActive = activeCategory === item.category;
 
   useEffect(()=>{
return ()=>{
    dispatch(clearSearch())
}
   },[])
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={() => {
       
        onPress(item.category)
        setTimeout(() => {
          dispatch(clearSearch())
        }, 0);
           
      
      }}
      className={`h-16 px-3 justify-center border-b border-gray-200 ${
        disabled
          ? 'bg-gray-200'
          : isActive
          ? 'bg-blue-600'
          : 'bg-gray-50'
      }`}
      style={{ opacity: disabled ? 0.5 : 1 }}
    >
      <Text
        numberOfLines={2}
        className={`text-[13px] ${
          disabled
            ? 'text-gray-400'
            : isActive
            ? 'text-white font-semibold'
            : 'text-gray-800'
        }`}
      >
        {item.category === 'all' ? 'All Services' : item.category}
      </Text>
    </TouchableOpacity>
  );
};

export default memo(CategoryItem);
