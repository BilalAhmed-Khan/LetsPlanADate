import Foundation
import AVFoundation
import AudioToolbox
import React

@objc(RingtoneModule)
class RingtoneModule: NSObject {
  private var audioPlayer: AVAudioPlayer?
  private var isRinging = false
  
  @objc
  static func requiresMainQueueSetup() -> Bool {
    return false
  }
  
  @objc
  func startRinging(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    // Stop any existing ringtone first
    stopRinging(nil, rejecter: nil)
    
    do {
      // Configure audio session for playback
      let audioSession = AVAudioSession.sharedInstance()
      try audioSession.setCategory(.playback, mode: .default, options: [.mixWithOthers])
      try audioSession.setActive(true)
      
      // Try to use system default ringtone sound
      // iOS doesn't have direct access to ringtone like Android,
      // so we'll use a system sound or bundled sound
      
      // Option 1: Try to use a bundled ringtone file
      if let soundPath = Bundle.main.path(forResource: "ringtone", ofType: "mp3") {
        let soundURL = URL(fileURLWithPath: soundPath)
        audioPlayer = try AVAudioPlayer(contentsOf: soundURL)
        audioPlayer?.numberOfLoops = -1 // Loop indefinitely
        audioPlayer?.volume = 1.0
        audioPlayer?.play()
        isRinging = true
        resolve(true)
        return
      }
      
      // Option 2: Use system sound (limited but works without bundled file)
      // Play system sound in a loop using a timer
      // Note: System sounds are short, so we'll play them repeatedly
      playSystemSoundLoop()
      isRinging = true
      resolve(true)
      
    } catch {
      reject("ERROR", "Failed to start ringtone: \(error.localizedDescription)", error)
    }
  }
  
  @objc
  func stopRinging(_ resolve: RCTPromiseResolveBlock?, rejecter reject: RCTPromiseRejectBlock?) {
    if let player = audioPlayer {
      player.stop()
      audioPlayer = nil
    }
    
    // Stop system sound timer if running
    systemSoundTimer?.invalidate()
    systemSoundTimer = nil
    
    isRinging = false
    
    // Deactivate audio session
    do {
      try AVAudioSession.sharedInstance().setActive(false)
    } catch {
      // Ignore error
    }
    
    resolve?(true)
  }
  
  private var systemSoundTimer: Timer?
  
  private func playSystemSoundLoop() {
    // Use system sound ID 1000 (default ringtone-like sound)
    // You can change this to other system sound IDs if needed
    let systemSoundID: SystemSoundID = 1000
    
    // Play immediately
    AudioServicesPlaySystemSound(systemSoundID)
    
    // Set up timer to play every 2 seconds (approximate duration of most system sounds)
    systemSoundTimer = Timer.scheduledTimer(withTimeInterval: 2.0, repeats: true) { [weak self] _ in
      guard let self = self, self.isRinging else {
        self?.systemSoundTimer?.invalidate()
        self?.systemSoundTimer = nil
        return
      }
      AudioServicesPlaySystemSound(systemSoundID)
    }
  }
}
