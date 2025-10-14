import type { ViewProps } from 'react-native';
import { DirectEventHandler } from 'react-native/Libraries/Types/CodegenTypes';
type PressBackAndroidEvent = Readonly<{}>;
interface NativeProps extends ViewProps {
    onPressBackAndroid?: DirectEventHandler<PressBackAndroidEvent>;
    statusBarTranslucent?: boolean;
    statusBarIconsStyle?: string;
    animationType: string;
}
declare const _default: import("react-native/Libraries/Utilities/codegenNativeComponent").NativeComponentType<NativeProps>;
export default _default;
//# sourceMappingURL=NativeRNTModalView.d.ts.map