xcodebuild \
 -workspace ios/splash.xcworkspace \
 -scheme splash \
 -configuration Release \
 -sdk iphoneos \
 -archivePath ios/build/splash.xcarchive \
 archive

xcodebuild \
 -exportArchive \
 -archivePath ios/build/splash.xcarchive \
 -exportPath ios/build/ipa \
 -exportOptionsPlist exportOptions.plist