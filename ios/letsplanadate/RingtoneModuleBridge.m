#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(RingtoneModule, NSObject)

RCT_EXTERN_METHOD(startRinging:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(stopRinging:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

+ (BOOL)requiresMainQueueSetup
{
  return NO;
}

@end
