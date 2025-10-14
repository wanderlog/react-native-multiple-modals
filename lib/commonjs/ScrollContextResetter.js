"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ScrollContextResetter = void 0;
var _VirtualizedListContext = require("react-native/Libraries/Lists/VirtualizedListContext");
var _ScrollViewContext = _interopRequireDefault(require("react-native/Libraries/Components/ScrollView/ScrollViewContext"));
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
// This import was changed from `@react-native/virtualized-lists` to this
// because `@react-native/virtualized-lists` was first released for React Native
// 0.72. We can install the package and use it after upgrading React Native.

// Mimicking RN solution
// https://github.com/facebook/react-native/blob/main/packages/react-native/Libraries/Modal/Modal.js
const ScrollContextResetter = ({
  children
}) => {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_VirtualizedListContext.VirtualizedListContextResetter, {
    children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_ScrollViewContext.default.Provider, {
      value: null,
      children: children
    })
  });
};
exports.ScrollContextResetter = ScrollContextResetter;
//# sourceMappingURL=ScrollContextResetter.js.map