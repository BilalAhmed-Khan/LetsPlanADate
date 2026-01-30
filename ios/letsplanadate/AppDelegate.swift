import UIKit
import React
import React_RCTAppDelegate
import ReactAppDependencyProvider
import RNBootSplash

@main
class AppDelegate: UIResponder, UIApplicationDelegate {
  var window: UIWindow?

  var reactNativeDelegate: ReactNativeDelegate?
  var reactNativeFactory: RCTReactNativeFactory?

  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    let delegate = ReactNativeDelegate()
    // Pre-compute bundle URL *before* starting the bridge to avoid "trying to lock recursively".
    // RCTBundleURLProvider.sharedSettings() uses dispatch_once; calling it from sourceURL(for:)
    // during bridge init can re-enter and trigger the libdispatch crash.
    delegate.cachedBundleURL = ReactNativeDelegate.computeBundleURL()
    let factory = RCTReactNativeFactory(delegate: delegate)
    delegate.dependencyProvider = RCTAppDependencyProvider()

    reactNativeDelegate = delegate
    reactNativeFactory = factory

    window = UIWindow(frame: UIScreen.main.bounds)

    factory.startReactNative(
      withModuleName: "letsplanadate", // replace with your app's actual module name
      in: window,
      launchOptions: launchOptions
    )

    return true
  }
}

class ReactNativeDelegate: RCTDefaultReactNativeFactoryDelegate {
  /// Bundle URL computed before bridge starts; avoids calling RCTBundleURLProvider during bridge init (recursive dispatch_once).
  var cachedBundleURL: URL?

  override func sourceURL(for bridge: RCTBridge) -> URL? {
    return bundleURL()
  }

  override func customize(_ rootView: RCTRootView) {
    super.customize(rootView)
    // Defer BootSplash to next run loop to avoid "trying to lock recursively" in libdispatch
    DispatchQueue.main.async {
      RNBootSplash.initWithStoryboard("LaunchScreen", rootView: rootView)
    }
  }

  override func bundleURL() -> URL? {
    if let url = cachedBundleURL { return url }
    return ReactNativeDelegate.computeBundleURL()
  }

  /// Call this only before the bridge starts (e.g. in didFinishLaunchingWithOptions).
  static func computeBundleURL() -> URL? {
#if DEBUG
    return RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
#else
    return Bundle.main.url(forResource: "main", withExtension: "jsbundle")
#endif
  }
}
