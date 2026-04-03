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
    RNBootSplash.initWithStoryboard("LaunchScreen", rootView: rootView)
  }

  override func bundleURL() -> URL? {
    if let url = cachedBundleURL { return url }
    return ReactNativeDelegate.computeBundleURL()
  }

  /// Call this only before the bridge starts (e.g. in didFinishLaunchingWithOptions).
  /// In DEBUG we build the Metro URL in pure Swift so we never touch RCTBundleURLProvider
  /// or any RN/C++ singletons (dispatch_once), avoiding "trying to lock recursively" crash.
  static func computeBundleURL() -> URL? {
#if DEBUG
    return Self.metroBundleURL(bundleRoot: "index")
#else
    return Bundle.main.url(forResource: "main", withExtension: "jsbundle")
#endif
  }

  /// Builds the Metro dev server bundle URL using only Foundation. Do not call any React Native APIs here.
  private static func metroBundleURL(bundleRoot: String) -> URL? {
    let hostPort = UserDefaults.standard.string(forKey: "RCT_jsLocation") ?? "localhost"
    let (host, port): (String, Int) = {
      let parts = hostPort.split(separator: ":", maxSplits: 1, omittingEmptySubsequences: false)
      if parts.count == 2, let p = Int(parts[1]) {
        return (String(parts[0]), p)
      }
      return (hostPort, 8081)
    }()
    let path = "/\(bundleRoot).bundle"
    var components = URLComponents()
    components.scheme = "http"
    components.host = host
    components.port = port
    components.path = path
    components.queryItems = [
      URLQueryItem(name: "platform", value: "ios"),
      URLQueryItem(name: "dev", value: "true"),
      URLQueryItem(name: "lazy", value: "true"),
      URLQueryItem(name: "minify", value: "false"),
      URLQueryItem(name: "inlineSourceMap", value: "false"),
      URLQueryItem(name: "modulesOnly", value: "false"),
      URLQueryItem(name: "runModule", value: "true"),
    ]
    if let bundleId = Bundle.main.object(forInfoDictionaryKey: kCFBundleIdentifierKey as String) as? String {
      components.queryItems?.append(URLQueryItem(name: "app", value: bundleId))
    }
    return components.url
  }
}
