#ifndef RNTModalShadowView_h
#define RNTModalShadowView_h

// We had to patch this to get rid of the error when building for iOS release:
//
// > mobile/node_modules/react-native-multiple-modals/ios/RNTModalShadowView.h:8:33
// > Definition of 'RCTShadowView' must be imported from module
// > 'React.RCTShadowView' before it is required
#import <React/RCTShadowView.h>

// TODO Move to "Paper" flow

@interface RNTModalShadowView : RCTShadowView

@end

#endif /* RNTModalShadowView_h */
