"use strict";

// This import was changed from `@react-native/virtualized-lists` to this
// because `@react-native/virtualized-lists` was first released for React Native
// 0.72. We can install the package and use it after upgrading React Native.
import { VirtualizedListContextResetter } from 'react-native/Libraries/Lists/VirtualizedListContext';
import ScrollViewContext from 'react-native/Libraries/Components/ScrollView/ScrollViewContext';
import { jsx as _jsx } from "react/jsx-runtime";
// Mimicking RN solution
// https://github.com/facebook/react-native/blob/main/packages/react-native/Libraries/Modal/Modal.js
export const ScrollContextResetter = ({
  children
}) => {
  return /*#__PURE__*/_jsx(VirtualizedListContextResetter, {
    children: /*#__PURE__*/_jsx(ScrollViewContext.Provider, {
      value: null,
      children: children
    })
  });
};
//# sourceMappingURL=ScrollContextResetter.js.map