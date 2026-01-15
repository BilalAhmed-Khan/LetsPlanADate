#!/usr/bin/env ruby
# Script to fix duplicate WebRTC framework references in Xcode project

require 'xcodeproj'

project_path = 'Pods/Pods.xcodeproj'
project = Xcodeproj::Project.open(project_path)

# Find the aggregate target
target = project.targets.find { |t| t.name == 'Pods-letsplanadate' }

if target.nil?
  puts "Error: Could not find Pods-letsplanadate target"
  exit 1
end

puts "Found target: #{target.name}"

# Get frameworks build phase
frameworks_build_phase = target.frameworks_build_phase
framework_files = frameworks_build_phase.files.to_a

# Track WebRTC framework references
webrtc_refs = []
framework_files.each do |file|
  file_ref = file.file_ref
  next unless file_ref
  
  name = file_ref.display_name || file_ref.path || ''
  if name.downcase.include?('webrtc.xcframework') || name.downcase.include?('webrtc')
    webrtc_refs << { file: file, ref: file_ref, name: name }
  end
end

puts "Found #{webrtc_refs.length} WebRTC framework references:"
webrtc_refs.each_with_index do |item, idx|
  puts "  #{idx + 1}. #{item[:name]}"
end

# Remove duplicates, keeping only the first occurrence
if webrtc_refs.length > 1
  puts "\nRemoving #{webrtc_refs.length - 1} duplicate(s)..."
  webrtc_refs[1..-1].each do |item|
    puts "  Removing: #{item[:name]}"
    frameworks_build_phase.remove_file_reference(item[:ref])
  end
end

# Also check for duplicate file references in the project
webrtc_file_refs = []
project.files.each do |file_ref|
  name = file_ref.display_name || file_ref.path || ''
  if name.downcase.include?('webrtc.xcframework')
    webrtc_file_refs << file_ref
  end
end

if webrtc_file_refs.length > 1
  puts "\nFound #{webrtc_file_refs.length} WebRTC xcframework file references in project"
  puts "Removing duplicates..."
  webrtc_file_refs[1..-1].each do |file_ref|
    puts "  Removing file reference: #{file_ref.display_name || file_ref.path}"
    # Remove from all groups
    project.groups.each do |group|
      group.children.delete(file_ref) if group.children.include?(file_ref)
    end
    # Remove from project
    project.files.delete(file_ref)
  end
end

project.save
puts "\nProject saved successfully!"
